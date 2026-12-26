#!/usr/bin/env python3
"""Build the CV pages from tools/cv/cv.json.

    python3 tools/cv/build.py                    # from the repo root
    python3 tools/cv/build.py --version ID       # one version's PDF and Word file, for your own use

Writes
  static/cv.html         the public CV (brewkits.dev/cv) with the PDF and Word files embedded
  static/cv-studio.html  CV Studio, with cv.json as its starting data
  static/cv-jd/<id>/     PDF and Word for each active JD in prep/registry.json (its cvVersion)

The public page shows the version marked "publish": true in cv.json.

With --version, only tools/cv/out/ is written (it is not committed). That build also reads
tools/cv/versions.private.json when it exists: versions tailored to one job description, kept out
of git so the public repo does not show where you apply. The normal build never reads that file.
Needs python-docx (pip install python-docx) and LibreOffice (soffice) for the PDF.
"""
import base64, html, json, os, re, shutil, subprocess, sys, tempfile

from docx import Document
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Mm, Pt, RGBColor

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SECTIONS = ["summary", "highlights", "employment", "projects", "skills", "education", "languages", "courses", "extra"]
FILE_BASE = "Nguyen-Tuan-Viet-CV"

ACCENT = "22385C"; BRASS = "A8823A"; INK = "1F252E"; MUTED = "4A5361"; HEAD = "14181F"
SERIF = "Cambria"; SANS = "Calibri"


# ---------------------------------------------------------------- data

def load(path):
    with open(path, encoding="utf-8") as f:
        cv = json.load(f)
    if cv.get("format") != "brewkits-cv" or cv.get("schema") != 3:
        sys.exit("cv.json must have format brewkits-cv and schema 3")
    ids = []
    for key in ["highlights", "employment", "projects", "skills", "education", "languages", "courses", "extra"]:
        for item in cv.get(key, []):
            ids.append(item["id"])
            ids.extend(b["id"] for b in item.get("bullets", []))
    dupes = {i for i in ids if ids.count(i) > 1}
    if dupes:
        sys.exit("duplicate ids in cv.json: " + ", ".join(sorted(dupes)))
    published = [v for v in cv["versions"] if v.get("publish")]
    if len(published) != 1:
        sys.exit('exactly one version in cv.json needs "publish": true')
    return cv, published[0]


def resolve(cv, version):
    """The content one version shows: items switched off are left out, rewritten bullets replaced."""
    off = set(version.get("off", []))
    rewrite = version.get("rewrite", {})
    keep = lambda items: [i for i in items if i["id"] not in off]
    view = {k: keep(cv.get(k, [])) for k in ["highlights", "projects", "skills", "education", "languages", "courses", "extra"]}
    view["employment"] = [
        dict(e, bullets=[dict(b, text=rewrite.get(b["id"]) or b["text"]) for b in keep(e["bullets"])])
        for e in keep(cv["employment"])
    ]
    hidden = set(version["layout"].get("hidden", []))
    order = [s for s in version["layout"]["order"] if s in SECTIONS]
    order += [s for s in SECTIONS if s not in order]
    view["order"] = [s for s in order if s not in hidden]
    view["title"], view["summary"] = version["title"], version["summary"]
    view["profile"] = cv["profile"]
    return view


def contacts(profile, phone=True):
    """Contact links. The phone number goes only into the PDF and Word files, not into the web pages (phone=False)."""
    out = []
    if profile.get("email"):
        out.append((profile["email"], "mailto:" + profile["email"]))
    if phone and profile.get("phone"):
        out.append((profile["phone"], "tel:" + re.sub(r"[^0-9+]", "", profile["phone"])))
    for key in ["linkedin", "github", "portfolio"]:
        if profile.get(key):
            out.append((label(profile[key]), profile[key]))
    return out


def label(url):
    return re.sub(r"/$", "", re.sub(r"^https?://(www\.)?", "", url))


def languages_line(view):
    return " · ".join(f'{l["name"]} ({l["level"]})' if l.get("level") else l["name"] for l in view["languages"])


# ---------------------------------------------------------------- Word

def run(p, text, size=10, bold=False, color=INK, font=SANS, italic=False):
    r = p.add_run(text); r.bold = bold; r.italic = italic
    r.font.size = Pt(size); r.font.color.rgb = RGBColor.from_string(color); r.font.name = font
    r._element.rPr.rFonts.set(qn("w:eastAsia"), font)
    return r


def para(doc, before=0, after=2, line=1.12):
    p = doc.add_paragraph(); pf = p.paragraph_format
    pf.space_before = Pt(before); pf.space_after = Pt(after); pf.line_spacing = line
    return p


def border_bottom(p, color="D9D4C7", sz=6):
    pPr = p._p.get_or_add_pPr(); b = OxmlElement("w:pBdr"); e = OxmlElement("w:bottom")
    for k, v in (("w:val", "single"), ("w:sz", str(sz)), ("w:space", "4"), ("w:color", color)):
        e.set(qn(k), v)
    b.append(e); pPr.append(b)


def hyperlink(p, text, url, size=9.5):
    rid = p.part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
    h = OxmlElement("w:hyperlink"); h.set(qn("r:id"), rid)
    r = OxmlElement("w:r"); rPr = OxmlElement("w:rPr")
    f = OxmlElement("w:rFonts"); f.set(qn("w:ascii"), SANS); f.set(qn("w:hAnsi"), SANS); rPr.append(f)
    c = OxmlElement("w:color"); c.set(qn("w:val"), MUTED); rPr.append(c)
    s = OxmlElement("w:sz"); s.set(qn("w:val"), str(int(size * 2))); rPr.append(s)
    r.append(rPr); t = OxmlElement("w:t"); t.text = text; t.set(qn("xml:space"), "preserve"); r.append(t); h.append(r)
    p._p.append(h)


def heading(doc, text):
    p = para(doc, before=10, after=4); run(p, text.upper(), 9, True, ACCENT)
    rPr = p.runs[0]._element.get_or_add_rPr(); sp = OxmlElement("w:spacing"); sp.set(qn("w:val"), "24"); rPr.append(sp)


def build_docx(view, path):
    prof = view["profile"]
    doc = Document()
    sec = doc.sections[0]; sec.page_width = Mm(210); sec.page_height = Mm(297)
    sec.left_margin = sec.right_margin = Mm(18); sec.top_margin = Mm(16); sec.bottom_margin = Mm(14)
    st = doc.styles["Normal"]; st.font.name = SANS; st.font.size = Pt(10)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), SANS)
    width = sec.page_width - sec.left_margin - sec.right_margin
    p = para(doc, after=2, line=1.0); run(p, prof["fullName"], 26, True, HEAD, SERIF)
    p = para(doc, after=3); run(p, view["title"], 11.5, True, ACCENT)
    # Location on its own line and the links on the next, so no link breaks across two lines.
    p = para(doc, after=1); run(p, prof["location"], 9.5, color=MUTED)
    p = para(doc, after=0)
    links = contacts(prof)
    for i, (t, u) in enumerate(links):
        hyperlink(p, t, u)
        if i < len(links) - 1:
            run(p, " · ", 9.5, color=MUTED)
    border_bottom(p, BRASS, 8)

    def summary():
        if view["summary"]:
            heading(doc, "Summary"); p = para(doc, after=2); run(p, view["summary"], 10)

    def highlights():
        if view["highlights"]:
            heading(doc, "Highlights")
            for h in view["highlights"]:
                p = para(doc, after=1); run(p, h["title"] + ": ", 10, True, HEAD); run(p, h["text"], 10)

    def employment():
        if not view["employment"]:
            return
        heading(doc, "Experience")
        for e in view["employment"]:
            p = para(doc, before=5, after=1)
            p.paragraph_format.tab_stops.add_tab_stop(width, WD_TAB_ALIGNMENT.RIGHT)
            p.paragraph_format.keep_with_next = True
            run(p, e["role"] + " · ", 10.5, True, HEAD); run(p, e["company"], 10.5, True, ACCENT)
            if e.get("type"):
                run(p, " · " + e["type"], 10.5, False, MUTED)
            run(p, "\t" + e["period"], 9.5, color=MUTED)
            if e.get("note"):
                p = para(doc, after=1); p.paragraph_format.keep_with_next = True; run(p, e["note"], 9.5, color=MUTED)
            for b in e["bullets"]:
                p = doc.add_paragraph(style="List Bullet"); pf = p.paragraph_format
                pf.space_after = Pt(1); pf.line_spacing = 1.1; pf.keep_with_next = True; run(p, b["text"], 10)
            if e.get("technologies"):
                p = para(doc, after=1); run(p, e["technologies"], 9, color=MUTED, italic=True)

    def projects():
        if view["projects"]:
            heading(doc, "Selected projects")
            for x in view["projects"]:
                p = para(doc, after=2); run(p, x["name"] + " · ", 10, True, HEAD); run(p, x["description"] + " ", 10)
                if x.get("url"):
                    hyperlink(p, label(x["url"]), x["url"], 10)

    def skills():
        if view["skills"]:
            heading(doc, "Skills")
            for s in view["skills"]:
                p = para(doc, after=1); run(p, s["category"] + ": ", 10, True, HEAD); run(p, ", ".join(s["items"]), 10)

    def education():
        if view["education"]:
            heading(doc, "Education")
            for e in view["education"]:
                p = para(doc, after=1); run(p, e["degree"], 10, True, HEAD); run(p, ", " + e["school"] + ", " + e["period"], 10)

    def lang_courses(show_lang, show_courses):
        langs = languages_line(view) if show_lang else ""
        courses = view["courses"] if show_courses else []
        if not langs and not courses:
            return
        heading(doc, "Languages & development" if langs and courses else "Languages" if langs else "Professional development")
        if langs:
            p = para(doc, after=1); run(p, langs, 10)
        for c in courses:
            p = para(doc, after=1); run(p, c["name"], 10, True, HEAD); run(p, ", " + c["provider"] + ", " + c["period"], 10)

    def extra():
        for x in view["extra"]:
            heading(doc, x["name"] or "Additional information")
            p = para(doc, after=2); run(p, x["description"], 10)

    done = set()
    for key in view["order"]:
        if key in ("languages", "courses"):
            if "lang_courses" not in done:
                lang_courses("languages" in view["order"], "courses" in view["order"]); done.add("lang_courses")
            continue
        {"summary": summary, "highlights": highlights, "employment": employment, "projects": projects,
         "skills": skills, "education": education, "extra": extra}[key]()

    cp = doc.core_properties
    cp.author = prof["fullName"]; cp.title = prof["fullName"] + " · CV"; cp.comments = ""; cp.last_modified_by = prof["fullName"]
    doc.save(path)


# ---------------------------------------------------------------- public page

E = html.escape
CSS = """
:root{color-scheme:light;--accent:#22385C;--brass:#a8823a;--ink:#1f252e;--head:#14181f;--muted:#4a5361;--line:#d9d4c7;--card:#f6f4ef}
*{box-sizing:border-box}body{margin:0;background:#eef0f3;font-family:Inter,"Helvetica Neue",Arial,system-ui,sans-serif;color:var(--ink)}
.downloads{max-width:860px;margin:18px auto 10px;display:flex;gap:10px;justify-content:flex-end;padding:0 12px}
.downloads a{font-size:.85rem;font-weight:600;color:var(--accent);background:#fff;border:1px solid var(--line);border-radius:999px;padding:.45em 1em;text-decoration:none}
.downloads a:hover{border-color:var(--accent)}
.paper{background:#fff;max-width:860px;margin:0 auto 40px;padding:clamp(24px,5vw,64px);box-shadow:0 6px 32px #14203510;font-size:15px;line-height:1.5;overflow-wrap:anywhere}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
header{border-bottom:1px solid var(--line);padding-bottom:1.1rem}
.namerow{display:flex;justify-content:space-between;align-items:flex-end;gap:24px}
h1{margin:0;font-family:Newsreader,"Iowan Old Style",Georgia,serif;font-weight:600;font-size:clamp(2.1rem,4.5vw,2.9rem);line-height:1.05;letter-spacing:-.01em;color:var(--head)}
.bar{width:56px;height:3px;background:var(--brass);margin-bottom:.6rem;flex:none}
.headline{margin:.55rem 0 .5rem;font-weight:600;color:var(--accent);font-size:1.05rem}
.contact{display:flex;flex-wrap:wrap;gap:.25em 1em;font-size:.86rem;color:var(--muted)}.contact a{color:var(--muted)}
section{margin-top:1.5rem}h2{margin:0 0 .6rem;font-size:.78rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.card{background:var(--card);border-radius:8px;padding:.85rem 1rem}.card p{margin:0;font-size:.88rem;color:#3b4452}
.card .card-t{font-family:Newsreader,"Iowan Old Style",Georgia,serif;font-size:1.05rem;font-weight:600;color:var(--head);margin-bottom:.25rem}
article+article{margin-top:1.05rem}.row{display:flex;justify-content:space-between;align-items:baseline;gap:16px}
h3{margin:0;font-size:1rem;font-weight:600;color:var(--head)}.co{color:var(--accent)}.muted{color:var(--muted);font-weight:400}
.date{margin:0;font-size:.86rem;color:var(--muted);white-space:nowrap;font-variant-numeric:tabular-nums}
.meta{margin:.15rem 0 0;font-size:.86rem;color:var(--muted)}ul{margin:.35rem 0 0;padding-left:1.15em}li{margin:.15rem 0}li::marker{color:var(--brass)}
.stack{margin:.3rem 0 0;font-size:.82rem;color:var(--muted)}
section>p{margin:.3rem 0}dl{display:grid;grid-template-columns:170px minmax(0,1fr);gap:.25rem 1rem;margin:0}dt{font-weight:600;color:var(--head)}dd{margin:0}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}.two section{margin-top:0}.two p{margin:.2rem 0}
strong{color:var(--head);font-weight:600}
@media (max-width:640px){.cards,.two{grid-template-columns:1fr}.row{flex-direction:column;gap:0}dl{grid-template-columns:1fr}.bar{display:none}}
@media print{@page{size:A4;margin:14mm 16mm}body{background:#fff}.downloads{display:none}.paper{box-shadow:none;max-width:none;margin:0;padding:0;font-size:10.5pt}article{break-inside:avoid}}
"""


def build_html(view, pdf_b64, docx_b64):
    prof = view["profile"]
    links = " ".join(f'<span><a href="{E(u)}">{E(t)}</a></span>' for t, u in contacts(prof, phone=False))

    def employment():
        out = ""
        for e in view["employment"]:
            sfx = f' <span class="muted">· {E(e["type"])}</span>' if e.get("type") else ""
            nt = f'<p class="meta">{E(e["note"])}</p>' if e.get("note") else ""
            lis = "".join(f'<li>{E(b["text"])}</li>' for b in e["bullets"])
            ul = f"<ul>{lis}</ul>" if lis else ""
            st = f'<p class="stack">{E(e["technologies"])}</p>' if e.get("technologies") else ""
            out += (f'<article><div class="row"><h3>{E(e["role"])} · <span class="co">{E(e["company"])}</span>{sfx}</h3>'
                    f'<p class="date">{E(e["period"])}</p></div>{nt}{ul}{st}</article>')
        return f"<section><h2>Experience</h2>{out}</section>" if out else ""

    def bottom():
        edu = "".join(f'<p><strong>{E(e["degree"])}</strong>, {E(e["school"])}, {E(e["period"])}</p>' for e in view["education"]) \
            if "education" in view["order"] else ""
        langs = languages_line(view) if "languages" in view["order"] else ""
        crs = "".join(f'<p><strong>{E(c["name"])}</strong>, {E(c["provider"])}, {E(c["period"])}</p>' for c in view["courses"]) \
            if "courses" in view["order"] else ""
        parts = []
        if edu:
            parts.append(f"<section><h2>Education</h2>{edu}</section>")
        if langs or crs:
            title = "Languages &amp; development" if langs and crs else "Languages" if langs else "Professional development"
            parts.append(f"<section><h2>{title}</h2>" + (f"<p>{E(langs)}</p>" if langs else "") + f"{crs}</section>")
        return f'<section class="two">{"".join(parts)}</section>' if parts else ""

    blocks = {
        "summary": lambda: f'<section><h2>Summary</h2><p>{E(view["summary"])}</p></section>' if view["summary"] else "",
        "highlights": lambda: '<section class="cards">' + "".join(
            f'<div class="card"><p class="card-t">{E(h["title"])}</p><p>{E(h["text"])}</p></div>' for h in view["highlights"]
        ) + "</section>" if view["highlights"] else "",
        "employment": employment,
        "projects": lambda: "<section><h2>Selected projects</h2>" + "".join(
            f'<p><strong>{E(x["name"])}</strong> · {E(x["description"])}'
            + (f' <a href="{E(x["url"])}">{E(label(x["url"]))}</a>' if x.get("url") else "") + "</p>"
            for x in view["projects"]) + "</section>" if view["projects"] else "",
        "skills": lambda: "<section><h2>Skills</h2><dl>" + "".join(
            f'<dt>{E(s["category"])}</dt><dd>{E(", ".join(s["items"]))}</dd>' for s in view["skills"]
        ) + "</dl></section>" if view["skills"] else "",
        "extra": lambda: "".join(
            f'<section><h2>{E(x["name"] or "Additional information")}</h2><p>{E(x["description"])}</p></section>' for x in view["extra"]),
    }
    body, bottom_done = "", False
    for key in view["order"]:
        if key in ("education", "languages", "courses"):
            if not bottom_done:
                body += bottom(); bottom_done = True
            continue
        body += blocks[key]()

    title_short = view["title"].split(" · ")[0]
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow, noarchive"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{E(prof["fullName"])} | {E(title_short)} | Kotlin Multiplatform &amp; Flutter</title><style>{CSS}</style></head><body><nav aria-label="Download résumé" class="downloads"><a href="data:application/pdf;base64,{pdf_b64}" download="{FILE_BASE}.pdf">Download PDF</a> <a href="data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,{docx_b64}" download="{FILE_BASE}.docx">Download Word</a></nav><main class="paper"><header><div class="namerow"><h1>{E(prof["fullName"])}</h1><div class="bar"></div></div><p class="headline">{E(view["title"])}</p><div class="contact"><span>{E(prof["location"])}</span> {links}</div></header>{body}</main></body></html>
"""


# ---------------------------------------------------------------- one version, local only

PRIVATE_VERSIONS = os.path.join(HERE, "versions.private.json")
OUT_DIR = os.path.join(HERE, "out")


def private_versions(cv):
    """Versions from versions.private.json; each must have a new id and need no publish flag."""
    if not os.path.exists(PRIVATE_VERSIONS):
        return []
    with open(PRIVATE_VERSIONS, encoding="utf-8") as f:
        data = json.load(f)
    versions = data.get("versions", []) if isinstance(data, dict) else data
    taken = {v["id"] for v in cv["versions"]}
    known = set()
    for key in ["highlights", "employment", "projects", "skills", "education", "languages", "courses", "extra"]:
        for item in cv.get(key, []):
            known.add(item["id"])
            known.update(b["id"] for b in item.get("bullets", []))
    main_layout = next(v for v in cv["versions"] if v.get("publish"))["layout"]
    for v in versions:
        if v["id"] in taken:
            sys.exit("versions.private.json: id %r is already used in cv.json" % v["id"])
        if v.get("publish"):
            sys.exit("versions.private.json: %r must not set publish" % v["id"])
        unknown = (set(v.get("off", [])) | set(v.get("rewrite", {}))) - known
        if unknown:
            sys.exit("versions.private.json: %r names ids not in cv.json: %s" % (v["id"], ", ".join(sorted(unknown))))
        v.setdefault("layout", main_layout)
        taken.add(v["id"])
    return versions


def with_added_skills(cv, version):
    """A private version may add items to skill groups ("addSkills": {group id: [items]}), for this build only."""
    extra = version.get("addSkills") or {}
    if not extra:
        return cv
    groups = {g["id"] for g in cv.get("skills", [])}
    unknown = set(extra) - groups
    if unknown:
        sys.exit("version %r: addSkills names unknown skill groups: %s" % (version["id"], ", ".join(sorted(unknown))))
    skills = [dict(g, items=g["items"] + [i for i in extra.get(g["id"], []) if i not in g["items"]]) for g in cv["skills"]]
    return dict(cv, skills=skills)


def render_files(cv, version, out_dir, base):
    """Write base.docx and base.pdf for one version into out_dir; returns the PDF page count."""
    view = resolve(with_added_skills(cv, version), version)
    if not shutil.which("soffice"):
        sys.exit("LibreOffice (soffice) is needed to make the PDF")
    os.makedirs(out_dir, exist_ok=True)
    docx_path = os.path.join(out_dir, base + ".docx")
    build_docx(view, docx_path)
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", out_dir, docx_path],
                   check=True, capture_output=True, timeout=180)
    with open(os.path.join(out_dir, base + ".pdf"), "rb") as f:
        return len(re.findall(rb"/Type\s*/Page(?!s)", f.read()))


def build_one(cv, version_id):
    versions = cv["versions"] + private_versions(cv)
    match = [v for v in versions if v["id"] == version_id]
    if not match:
        sys.exit("no version %r; known: %s" % (version_id, ", ".join(v["id"] for v in versions)))
    base = "%s-%s" % (FILE_BASE, version_id)
    pages = render_files(cv, match[0], OUT_DIR, base)
    print("wrote tools/cv/out/%s.pdf and .docx (version: %s)" % (base, version_id))
    print("PDF pages: %d" % pages)


# ---------------------------------------------------------------- CVs for the JDs in /prep

JD_DIR = os.path.join(ROOT, "static", "cv-jd")
REGISTRY = os.path.join(ROOT, "prep", "registry.json")


def build_jd_cvs(cv):
    """One PDF and Word file per active JD in prep/registry.json, from the cv.json version it names.

    Files go to static/cv-jd/<version id>/. A JD that is no longer active loses its files, so a CV
    stays downloadable only while you apply there. Versions only change what differs from the master
    CV, so these files follow every change to the master on the next build.
    """
    if not os.path.exists(REGISTRY):
        return []
    with open(REGISTRY, encoding="utf-8") as f:
        registry = json.load(f)
    versions = {v["id"]: v for v in cv["versions"]}
    wanted = []
    for jd in registry.get("jds", []):
        vid = jd.get("cvVersion")
        if not vid or jd.get("status", "active") != "active":
            continue
        if vid not in versions:
            sys.exit("prep/registry.json: JD %r names cvVersion %r, which is not in cv.json" % (jd["id"], vid))
        wanted.append(vid)
    if os.path.isdir(JD_DIR):
        for name in os.listdir(JD_DIR):
            if name not in wanted:
                shutil.rmtree(os.path.join(JD_DIR, name))
    report = []
    for vid in wanted:
        pages = render_files(cv, versions[vid], os.path.join(JD_DIR, vid), "%s-%s" % (FILE_BASE, vid))
        report.append((vid, pages))
    return report


# ---------------------------------------------------------------- CV Studio

def build_studio(cv):
    with open(os.path.join(HERE, "studio.html"), encoding="utf-8") as f:
        source = f.read()
    # The editor is a public page too, so its starting data leaves out the phone number;
    # type it in CV Studio once and it stays in that browser.
    cv = dict(cv, profile=dict(cv["profile"], phone=""))
    seed = json.dumps(cv, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    marker = re.compile(r'(<script id="seed" type="application/json">)(.*?)(</script>)', re.S)
    if not marker.search(source):
        sys.exit("studio.html has no seed script")
    return marker.sub(lambda m: m.group(1) + seed + m.group(3), source, count=1)


def main():
    cv, version = load(os.path.join(HERE, "cv.json"))
    if len(sys.argv) == 3 and sys.argv[1] == "--version":
        return build_one(cv, sys.argv[2])
    if len(sys.argv) > 1:
        sys.exit("usage: build.py [--version ID]")
    view = resolve(cv, version)
    if not shutil.which("soffice"):
        sys.exit("LibreOffice (soffice) is needed to make the PDF")
    with tempfile.TemporaryDirectory() as tmp:
        docx_path = os.path.join(tmp, FILE_BASE + ".docx")
        build_docx(view, docx_path)
        subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", tmp, docx_path],
                       check=True, capture_output=True, timeout=180)
        with open(os.path.join(tmp, FILE_BASE + ".pdf"), "rb") as f:
            pages = len(re.findall(rb"/Type\s*/Page(?!s)", f.read()))
        b64 = lambda name: base64.b64encode(open(os.path.join(tmp, name), "rb").read()).decode()
        page = build_html(view, b64(FILE_BASE + ".pdf"), b64(FILE_BASE + ".docx"))
    with open(os.path.join(ROOT, "static", "cv.html"), "w", encoding="utf-8") as f:
        f.write(page)
    with open(os.path.join(ROOT, "static", "cv-studio.html"), "w", encoding="utf-8") as f:
        f.write(build_studio(cv))
    print("wrote static/cv.html (version: %s) and static/cv-studio.html" % version["id"])
    print("PDF pages: %d" % pages)
    for vid, jd_pages in build_jd_cvs(cv):
        print("wrote static/cv-jd/%s/ (%d PDF pages)" % (vid, jd_pages))


if __name__ == "__main__":
    main()
