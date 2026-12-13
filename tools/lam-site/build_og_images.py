#!/usr/bin/env python3
"""Build a share image (1200x630) for each LAM page and point the page at it.

Usage (from the repo root):
    python3 tools/lam-site/build_og_images.py            # images + HTML
    python3 tools/lam-site/build_og_images.py --images   # images only

Needs Pillow and fontTools (+brotli) to read the site's IBM Plex Mono woff2.
Title fonts come from the system: Inter Display Bold for Latin/Vietnamese,
IPA P Gothic for Japanese, WenQuanYi Zen Hei for Korean and Chinese.

Images go to static/lam/img/og/<page>.jpg. Every page that still uses the
shared img/og.jpg gets its own image, except index.html (it keeps the
hand-made og.jpg) and the legal/support pages (rarely shared).
The script rewrites og:image, twitter:image and the JSON-LD "image" of each
page it builds an image for. Running it twice gives the same result.
"""
import glob
import html
import io
import os
import random
import re
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
LAM = os.path.join(ROOT, 'static', 'lam')
OUT = os.path.join(LAM, 'img', 'og')
BASE = 'https://brewkits.dev/lam/'
W, H = 1200, 630

BG = (15, 14, 10)
CREAM = (249, 239, 227)
GOLD = (201, 162, 98)
MUTED = (150, 138, 118)
STRIP = (24, 21, 16)

FONT_LATIN = '/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf'
FONT_LATIN_MED = '/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf'
FONT_JA = '/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf'
FONT_CJK = '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'

# Guide index labels, taken from each language's guide hub title.
GUIDE_LABEL = {
    'en': 'Film Photography Guides',
    'vi': 'Hướng dẫn chụp ảnh phim',
    'ja': 'フィルム写真ガイド',
    'ko': '필름 사진 가이드',
    'zh-TW': '底片攝影指南',
}

UI_LANG = {'en': 'en', 'vi': 'vi', 'ja': 'ja', 'ko': 'ko', 'zh-TW': 'zh-TW'}


def film_label(path):
    name = os.path.splitext(os.path.basename(path))[0]
    return name.replace('_', ' ').upper()


# Visual for each page kind. Guides are keyed by their English slug.
VISUALS = {
    'index': ('strip', [('img/saigon-rain/gold.webp', 'GOLD'),
                        ('img/morning-cafe/velvet.webp', 'VELVET')]),
    'five-theme-personas': ('phones', ['boutique', 'fullscreen-iso']),
    'nine-bodies-nine-eras': ('grid', ['azure_100', 'chrome_64', 'cine_250d',
                                       'classic_400', 'portia_160', 'super8',
                                       'infra', 'mono_125', 'night_500t']),
    'lightroom-recipes-to-lam': ('strip', [('img/saigon-rain/source.webp', 'RAW'),
                                           ('img/saigon-rain/gold.webp', 'GOLD')]),
    'grain-halation-light-leak': ('strip', [('media/pier.webp', 'DISPOSABLE'),
                                            ('media/rocks.webp', 'CCD PINK')]),
    'not-a-filter-ai': ('strip', [('img/morning-cafe/source.webp', 'RAW'),
                                  ('img/morning-cafe/gold.webp', 'GOLD')]),
    'pro-mode-peaking-zebra-log': ('phones', ['fullscreen-pro', 'fullscreen-iso']),
    'recipe-code-sharing-a-look': ('grid', ['gold_200', 'portia_160',
                                            'mono_125', 'ccd_pink']),
    'the-double-processing-trap': ('strip', [('img/raw/saigon_street_raw.webp', 'RAW'),
                                             ('img/films/classic_400.webp', 'CLASSIC 400')]),
    'shutter-speed-on-a-phone': ('strip', [('img/raw/hoian_night_raw.webp', 'RAW'),
                                           ('media/beach.webp', 'GOLD 200')]),
    'true-skin-for-asian-skin': ('phones', ['fullscreen-iso', 'boutique']),
    'export-cube-lut-resolve-premiere': ('grid', ['cine_160', 'cine_250d',
                                                  'cinema_800', 'night_500t',
                                                  'super8', 'daily_200']),
    'compare': ('phones', ['boutique', 'fullscreen-pro']),
    'manual': ('phones', ['fullscreen-iso', 'fullscreen-pro']),
    'home': ('phones', ['boutique', 'fullscreen-iso']),
}

_mono_cache = {}


def mono(size):
    if size not in _mono_cache:
        from fontTools.ttLib import TTFont
        src = os.path.join(LAM, 'fonts', 'ibm-plex-mono-500-latin.woff2')
        t = TTFont(src)
        t.flavor = None
        buf = io.BytesIO()
        t.save(buf)
        buf.seek(0)
        _mono_cache[size] = ImageFont.truetype(buf, size)
    return _mono_cache[size]


def title_font(lang, size):
    if lang == 'ja':
        return ImageFont.truetype(FONT_JA, size)
    if lang in ('ko', 'zh-TW'):
        return ImageFont.truetype(FONT_CJK, size)
    return ImageFont.truetype(FONT_LATIN, size)


def label_font(lang, size):
    if lang == 'ja':
        return ImageFont.truetype(FONT_JA, size)
    if lang in ('ko', 'zh-TW'):
        return ImageFont.truetype(FONT_CJK, size)
    return ImageFont.truetype(FONT_LATIN_MED, size)


NO_START = set('、。，．,.：:；;！!？?」』）)】〉》ー・…')


def tokens(text, lang):
    if lang in ('ja', 'zh-TW'):
        out = []
        for m in re.finditer(r'[A-Za-z0-9.\-/&\'’]+|[゠-ヿ]+|\s+|.', text):
            out.append(m.group(0))
        return out
    return re.findall(r'\S+\s*', text)


def wrap(text, font, width, lang):
    lines, cur = [], ''
    for tok in tokens(text, lang):
        trial = cur + tok
        if font.getlength(trial.rstrip()) <= width or not cur.strip():
            cur = trial
            continue
        if tok.strip() and tok[0] in NO_START:
            cur = trial
            continue
        lines.append(cur.rstrip())
        cur = tok.lstrip()
    if cur.strip():
        lines.append(cur.rstrip())
    return lines


def fit_title(text, lang, width, max_lines=4):
    size = 64 if lang not in ('ja', 'ko', 'zh-TW') else 58
    while size > 30:
        f = title_font(lang, size)
        lines = wrap(text, f, width, lang)
        if len(lines) <= max_lines and all(f.getlength(l) <= width for l in lines):
            return f, size, lines
        size -= 2
    f = title_font(lang, size)
    return f, size, wrap(text, f, width, lang)[:max_lines]


def grain(img, amount=7, seed=7):
    rnd = random.Random(seed)
    noise = Image.new('L', (W // 2, H // 2))
    noise.putdata([128 + int(rnd.gauss(0, amount)) for _ in range(noise.width * noise.height)])
    noise = noise.resize((W, H))
    return Image.blend(img, Image.merge('RGB', (noise, noise, noise)), 0.06)


def cover(im, w, h):
    im = im.convert('RGB')
    r = max(w / im.width, h / im.height)
    im = im.resize((max(w, round(im.width * r)), max(h, round(im.height * r))), Image.LANCZOS)
    x = (im.width - w) // 2
    y = (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


def rounded(im, radius):
    mask = Image.new('L', im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, im.width - 1, im.height - 1), radius, fill=255)
    return mask


def draw_strip(canvas, frames):
    d = ImageDraw.Draw(canvas)
    x0, y0, y1 = 664, 64, 566
    d.rectangle((x0, y0, W, y1), fill=STRIP)
    for x in range(x0 + 14, W, 36):
        d.rounded_rectangle((x, y0 + 12, x + 16, y0 + 26), 3, fill=BG)
        d.rounded_rectangle((x, y1 - 26, x + 16, y1 - 12), 3, fill=BG)
    fw, fh, gap = 300, 372, 22
    x = 690
    lf = mono(14)
    for path, label in frames:
        im = cover(Image.open(os.path.join(LAM, path)), fw, fh)
        d.rectangle((x - 3, y0 + 44, x + fw + 2, y0 + 44 + fh + 5), fill=(232, 222, 200))
        canvas.paste(im, (x, y0 + 47))
        d.text((x, y0 + 44 + fh + 18), label, font=lf, fill=GOLD)
        x += fw + gap + 6


def draw_grid(canvas, films):
    d = ImageDraw.Draw(canvas)
    n = len(films)
    cols = 3 if n >= 6 else 2
    rows = (n + cols - 1) // cols
    area_x, area_y, area_w, area_h = 664, 70, 492, 490
    gap = 14
    lab = 24
    cw = (area_w - gap * (cols - 1)) // cols
    ch = min(int(cw * 0.72), (area_h - gap * (rows - 1)) // rows - lab)
    total_h = rows * (ch + lab) + gap * (rows - 1)
    oy = area_y + (area_h - total_h) // 2
    lf = mono(13 if cols == 3 else 15)
    for i, name in enumerate(films):
        r, c = divmod(i, cols)
        x = area_x + c * (cw + gap)
        y = oy + r * (ch + lab + gap)
        path = os.path.join(LAM, 'img', 'films', name + '.webp')
        im = cover(Image.open(path), cw, ch)
        d.rectangle((x - 2, y - 2, x + cw + 1, y + ch + 1), fill=(232, 222, 200))
        canvas.paste(im, (x, y))
        d.text((x, y + ch + 7), film_label(name), font=lf, fill=GOLD)


def phone(shot, lang, h):
    ul = UI_LANG.get(lang, 'en')
    p = os.path.join(LAM, 'img', 'ui', ul, shot + '.webp')
    if not os.path.exists(p):
        p = os.path.join(LAM, 'img', 'ui', 'en', shot + '.webp')
    im = Image.open(p).convert('RGB')
    w = round(im.width * h / im.height)
    im = im.resize((w, h), Image.LANCZOS)
    bez = 9
    body = Image.new('RGB', (w + bez * 2, h + bez * 2), (38, 35, 30))
    body.paste(im, (bez, bez), rounded(im, 30))
    return body, rounded(body, 38)


def draw_phones(canvas, shots, lang):
    back, back_mask = phone(shots[1], lang, 470)
    front, front_mask = phone(shots[0], lang, 530)
    shadow = Image.new('L', canvas.size, 0)
    sd = ImageDraw.Draw(shadow)
    bx, by = 960, 92
    fx, fy = 760, 46
    sd.rounded_rectangle((bx + 10, by + 18, bx + back.width + 10, by + back.height + 18), 38, fill=150)
    sd.rounded_rectangle((fx + 10, fy + 18, fx + front.width + 10, fy + front.height + 18), 38, fill=170)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    canvas.paste((0, 0, 0), (0, 0), shadow)
    canvas.paste(back, (bx, by), back_mask)
    canvas.paste(front, (fx, fy), front_mask)


def render(page):
    canvas = grain(Image.new('RGB', (W, H), BG))
    kind, arg = VISUALS[page['visual']]
    if kind == 'strip':
        draw_strip(canvas, arg)
    elif kind == 'grid':
        draw_grid(canvas, arg)
    else:
        draw_phones(canvas, arg, page['lang'])
    d = ImageDraw.Draw(canvas)
    lang = page['lang']
    text_w = 560 if kind != 'phones' else 620
    tf, size, lines = fit_title(page['title'], lang, text_w)
    lh = round(size * (1.2 if lang in ('ja', 'ko', 'zh-TW') else 1.12))
    kick_font = label_font(lang, 20)
    kicker = page['kicker']
    sub_lines, sf = [], None
    if page.get('sub'):
        sf = label_font(lang, 26)
        sub_lines = wrap(page['sub'], sf, text_w, lang)[:2]
    block_h = 30 + 26 + lh * len(lines) + (18 + 38 * len(sub_lines) if sub_lines else 0)
    y = max(96, (H - block_h) // 2 - 16)
    d.text((58, y), 'LAM', font=mono(20), fill=GOLD)
    if kicker:
        kx = 58 + mono(20).getlength('LAM') + 14
        d.text((kx, y + 1), '·  ' + kicker, font=kick_font, fill=GOLD)
    y += 30 + 26
    stroke = 1 if lang in ('ja', 'ko', 'zh-TW') else 0
    for line in lines:
        d.text((58, y), line, font=tf, fill=CREAM, stroke_width=stroke, stroke_fill=CREAM)
        y += lh
    if sub_lines:
        y += 18
        for line in sub_lines:
            d.text((58, y), line, font=sf, fill=(214, 204, 186))
            y += 38
    d.text((58, H - 76), 'brewkits.dev/lam', font=mono(17), fill=MUTED)
    return canvas


def text_of(rx, s):
    m = re.search(rx, s, re.S)
    return html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip() if m else ''


def pages():
    out = []
    for rel in sorted(glob.glob('**/*.html', root_dir=LAM, recursive=True)):
        if rel == 'index.html' or re.search(r'(privacy|terms|support)', rel):
            continue
        s = open(os.path.join(LAM, rel), encoding='utf-8').read()
        if 'property="og:image"' not in s:
            continue
        cur = re.search(r'property="og:image" content="([^"]*)"', s).group(1)
        own = BASE + 'img/og/' + rel[:-5].replace('/', '-') + '.jpg'
        if cur not in (BASE + 'img/og.jpg', own):
            continue  # pages with their own photo (stories) keep it
        lang = re.search(r'<html[^>]*lang="([^"]+)"', s).group(1)
        h1 = text_of(r'<h1[^>]*>(.*?)</h1>', s)
        ogt = html.unescape(re.search(r'property="og:title" content="([^"]*)"', s).group(1))
        en = re.search(r'hreflang="en" href="([^"]*)"', s)
        en = en.group(1) if en else ''
        sub = ''
        if rel.startswith('guides/'):
            slug = en.rstrip('/').split('/')[-1].replace('.html', '')
            visual = 'index' if slug == 'en' else slug
            title, kicker = h1, GUIDE_LABEL[lang]
        elif rel.startswith('compare'):
            visual, title, kicker = 'compare', ogt, ''
        elif rel == 'manual.html':
            visual = 'manual'
            kicker = ogt.split('|')[0].strip()
            title = h1
        else:
            # Home pages: tagline as the title, as on the English og.jpg.
            visual = 'home'
            kicker = ogt.split('·', 1)[-1].strip()
            desc = html.unescape(re.search(r'property="og:description" content="([^"]*)"', s).group(1))
            parts = re.findall(r'[^。.]+[。.]', desc)
            title = parts[0].strip()
            sub = parts[1].strip() if len(parts) > 1 else ''
        out.append(dict(rel=rel, lang=lang, title=title, kicker=kicker,
                        visual=visual, url=own, html=s,
                        sub=sub))
    return out


def main():
    images_only = '--images' in sys.argv
    os.makedirs(OUT, exist_ok=True)
    for p in pages():
        img = render(p)
        dest = os.path.join(OUT, os.path.basename(p['url']))
        img.save(dest, 'JPEG', quality=80, optimize=True, progressive=True)
        if images_only:
            continue
        s = p['html']
        old = BASE + 'img/og.jpg'
        s = s.replace('property="og:image" content="%s"' % old,
                      'property="og:image" content="%s"' % p['url'])
        s = s.replace('name="twitter:image" content="%s"' % old,
                      'name="twitter:image" content="%s"' % p['url'])
        if p['rel'].startswith('guides/'):
            # Article image. The home pages' MobileApplication keeps og.jpg.
            s = s.replace('"image": "%s"' % old, '"image": "%s"' % p['url'])
            s = s.replace('"image":"%s"' % old, '"image":"%s"' % p['url'])
        if s != p['html']:
            open(os.path.join(LAM, p['rel']), 'w', encoding='utf-8').write(s)
        print(p['rel'], '->', os.path.basename(dest))


if __name__ == '__main__':
    main()
