#!/usr/bin/env python3
"""Split the 5-language legal pages (privacy, terms, support) into one URL per language.
Source of truth: tools/lam-site/legal-src/<page>.html (the original JS-toggled pages, 5 blocks each).
Output: static/lam/<page>.html (English, URL unchanged: store listings and the app link to it),
        static/lam/<page>-vi|-ja|-ko|-zh-tw.html. One h1 per page, self canonical, hreflang cluster, language links are
real <a>. The English page sends first-time visitors whose saved/browser language is vi/ja/ko/zh-TW to the localized page
(same preference key `lam_lang` as before; clicking the EN link stores 'en' so nobody loops)."""
import html, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'legal-src'); OUT = os.path.join(HERE, '..', '..', 'static', 'lam')
BASE = 'https://brewkits.dev/lam/'
LANGS = [('en', 'EN', 'en_US', ''), ('vi', 'VI', 'vi_VN', '-vi'), ('ja', 'JA', 'ja_JP', '-ja'), ('ko', 'KO', 'ko_KR', '-ko'), ('zh-TW', '繁', 'zh_TW', '-zh-tw')]
HREFLANG = {'en': 'en', 'vi': 'vi', 'ja': 'ja', 'ko': 'ko', 'zh-TW': 'zh-Hant'}
SUF = {l: s for l, _, _, s in LANGS}
NAMES = {'privacy': 'privacy', 'terms': 'terms', 'support': 'support'}
SUFFIX_TITLE = {'en': 'LAM Film', 'vi': 'LAM Film', 'ja': 'LAM Film', 'ko': 'LAM Film', 'zh-TW': 'LAM Film'}

def url(page, lang): return BASE + page + SUF[lang] + '.html'
def text(s): return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s))).strip()

def build(page):
    s = open(os.path.join(SRC, page + '.html'), encoding='utf-8').read()
    first = s.index('<div class="wrap" data-lang-content="en">')
    # the trailing language script starts at the last "<script>" (the first <script src=...> is read-theme.js, in the head)
    tail_i = s.rindex('<script>')
    head, body, tail = s[:first], s[first:tail_i], s[tail_i:]
    tail = tail[tail.index('</script>') + len('</script>'):]
    blocks = {m.group(1): m.group(0) for m in re.finditer(r'<div class="wrap" data-lang-content="([^"]+)">.*?(?=<!-- ─|\Z)', body, re.S)}
    assert sorted(blocks) == sorted(l for l, *_ in LANGS), (page, sorted(blocks))
    pages = {}
    for lang, label, loc, suf in LANGS:
        b = blocks[lang].replace('<div class="wrap" data-lang-content="%s">' % lang, '<div class="wrap">', 1)
        assert b.count('<h1') == 1, (page, lang)
        h1 = text(re.search(r'<h1[^>]*>(.*?)</h1>', b, re.S).group(1))
        if lang == 'en':
            title = re.search(r'<title>(.*?)</title>', head).group(1)
            desc = re.search(r'<meta name="description" content="([^"]*)"', head).group(1)
        else:
            title = html.escape('%s — LAM Film' % h1)
            lead = re.search(r'<p class="lead">(.*?)</p>', b, re.S)
            if lead: d = text(lead.group(1))
            else:
                ps = [text(p) for p in re.findall(r'<p>(.*?)</p>', b, re.S) if len(text(p)) > 40]
                d = ps[0]
            if len(d) > 155: d = d[:152].rsplit(' ', 1)[0] if ' ' in d[:152] else d[:152]; d = d.rstrip('、。,.，') + '…'
            desc = html.escape(d)
        h = head.replace('<html lang="en">', '<html lang="%s">' % lang, 1)
        h = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, h, 1)
        h = re.sub(r'(<meta name="description" content=")[^"]*', r'\g<1>' + desc.replace('\\', '\\\\'), h, 1)
        h = re.sub(r'(<meta property="og:title" content=")[^"]*', r'\g<1>' + title.replace('\\', '\\\\'), h, 1)
        h = re.sub(r'(<meta property="og:description" content=")[^"]*', r'\g<1>' + desc.replace('\\', '\\\\'), h, 1)
        h = re.sub(r'(<meta property="og:url" content=")[^"]*', r'\g<1>' + url(page, lang), h, 1)
        h = re.sub(r'(<meta property="og:locale" content=")[^"]*', r'\g<1>' + loc, h, 1)
        h = re.sub(r'(<link rel="canonical" href=")[^"]*', r'\g<1>' + url(page, lang), h, 1)
        alts = ''.join('<link rel="alternate" hreflang="%s" href="%s">\n' % (HREFLANG[l], url(page, l)) for l, *_ in LANGS)
        alts += '<link rel="alternate" hreflang="x-default" href="%s">\n' % url(page, 'en')
        h = h.replace('<link rel="icon"', alts + '<link rel="icon"', 1)
        h = h.replace('.langbar button{', '.langbar button,.langbar a{', 1).replace('.langbar button:hover{', '.langbar button:hover,.langbar a:hover{', 1).replace('.langbar button.on{', '.langbar button.on,.langbar a.on{', 1)
        h = h.replace('</style>', '  .langbar a{text-decoration:none;display:inline-block}\n</style>', 1) if '.langbar a{text-decoration' not in h else h
        bar = ''.join('<a href="%s" hreflang="%s" lang="%s"%s data-set-lang="%s">%s</a>\n      ' % (page + sfx + '.html', HREFLANG[l], l, ' class="on" aria-current="true"' if l == lang else '', l, lb) for l, lb, _, sfx in LANGS)
        h = re.sub(r'(<nav class="langbar" aria-label="Language">\s*).*?(\s*</nav>)', lambda m: m.group(1) + bar.strip() + m.group(2), h, 1, re.S)
        # keep the visitor inside their language when moving between the three legal pages
        sfx = SUF[lang]
        def loc_links(t):
            for p in NAMES: t = re.sub(r'href="%s\.html(["#?])' % p, lambda m: 'href="%s%s.html%s' % (p, sfx, m.group(1)), t)
            return t
        h, b = loc_links(h), loc_links(b)
        script = ''
        if lang == 'en':
            script = ('<script>\n(function(){var M={vi:"vi",ja:"ja",ko:"ko","zh-tw":"zh-tw","zh-hk":"zh-tw"};var P="%s";'
                      'document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-set-lang]");if(a){try{localStorage.setItem("lam_lang",a.getAttribute("data-set-lang"))}catch(x){}}});'
                      'var s=null;try{s=localStorage.getItem("lam_lang")}catch(x){}'
                      'var n=(s||navigator.language||"en").toLowerCase();var k=n.indexOf("zh-hant")===0?"zh-tw":(M[n]||M[n.split("-")[0]]);'
                      'if(s==="en"||!k||k==="zh"){return}if(k==="zh-tw"||M[k]){location.replace(P+"-"+k+".html")}})();\n</script>\n') % page
        pages[lang] = h + b + script + tail
    return pages

for page in NAMES:
    for lang, content in build(page).items():
        open(os.path.join(OUT, page + SUF[lang] + '.html'), 'w', encoding='utf-8').write(content)
print('ok')
