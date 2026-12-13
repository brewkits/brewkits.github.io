#!/usr/bin/env python3
"""Idempotently add (1) a store call-to-action with per-page campaign tags and (2) Article JSON-LD to every
LAM guide article under static/lam/guides/. Re-run after regenerating guide pages. Index pages get the call-to-action
only (since 13/12/2026), with ct=guides-<folder>: `python3 enhance_guides.py --index` touches only them.
Every page also gets Safari's Smart App Banner (apple-itunes-app meta); `--banner` adds only that, to all pages.
Markers: <!--lam-banner--> ... <!--/lam-banner-->, <!--lam-cta--> ... <!--/lam-cta-->, <!--lam-ld--> ... <!--/lam-ld-->, <!--lam-cta-css--> ... <!--/lam-cta-css-->.
No dates are written: the pages carry none, and inventing datePublished would be fabricated metadata."""
import glob, html, json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'static', 'lam', 'guides')
APPLE = 'https://apps.apple.com/app/id6773256954?pt=127982276&ct={ct}&mt=8'
PLAY = 'https://play.google.com/store/apps/details?id=dev.brewkits.lam&referrer=utm_source%3Dwebsite%26utm_medium%3Dguide%26utm_campaign%3D{ca}'

TXT = {
 'en': ('Try it in LAM', 'LAM is a film camera for iPhone and Android. Free to download.', 'Download on the App Store', 'Get it on Google Play'),
 'vi': ('Thử ngay trong LAM', 'LAM là máy ảnh phim cho iPhone và Android. Tải miễn phí.', 'Tải trên App Store', 'Tải trên Google Play'),
 'ja': ('LAM で試してみる', 'LAM は iPhone と Android のフィルムカメラアプリです。ダウンロードは無料。', 'App Store でダウンロード', 'Google Play で入手'),
 'ko': ('LAM에서 직접 써 보기', 'LAM은 iPhone과 Android용 필름 카메라 앱입니다. 무료로 다운로드할 수 있어요.', 'App Store에서 다운로드', 'Google Play에서 받기'),
 'zh-TW': ('在 LAM 親自試試', 'LAM 是適用於 iPhone 與 Android 的底片相機 App，可免費下載。', '在 App Store 下載', '在 Google Play 取得'),
}
CSS = """<!--lam-cta-css--><style>
.lam-cta{margin:40px 0 8px;padding:22px 24px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
.lam-cta h2{margin:0 0 6px;font-size:20px}
.lam-cta p{margin:0 0 16px;color:#d4d4d8}
.lam-cta .btns{display:flex;flex-wrap:wrap;gap:10px}
.lam-cta a{display:inline-block;padding:11px 18px;border-radius:10px;border:1px solid var(--primary);color:var(--primary);font-weight:600;text-decoration:none}
.lam-cta a:first-child{background:var(--primary);color:#000}
.lam-cta a:hover{text-decoration:none;opacity:.9}
</style><!--/lam-cta-css-->"""

BANNER = '<!--lam-banner--><meta name="apple-itunes-app" content="app-id=6773256954"><!--/lam-banner-->'

def strip(s, tag):
    return re.sub(r'<!--%s-->.*?<!--/%s-->\n?' % (tag, tag), '', s, flags=re.S)

def add_banner(s, path):
    s = strip(s, 'lam-banner')
    vp = re.search(r'<meta name="viewport"[^>]*>\n', s)
    assert vp, path
    return s[:vp.end()] + BANNER + '\n' + s[vp.end():]

def process_banner(path):
    s = open(path, encoding='utf-8').read()
    open(path, 'w', encoding='utf-8').write(add_banner(s, path))
    return 'banner'

def cta_html(lang, ct, ca):
    h, sub, b1, b2 = TXT[lang]
    return ('<!--lam-cta-->\n  <aside class="lam-cta" aria-label="LAM">\n    <h2>%s</h2>\n    <p>%s</p>\n    <div class="btns">\n'
            '      <a href="%s" rel="noopener">%s</a>\n      <a href="%s" rel="noopener">%s</a>\n    </div>\n  </aside>\n<!--/lam-cta-->\n'
            % (h, sub, html.escape(APPLE.format(ct=ct)), b1, html.escape(PLAY.format(ca=ca)), b2))

def process_index(path):
    s = open(path, encoding='utf-8').read()
    lang = re.search(r'<html lang="([^"]+)"', s).group(1)
    if lang not in TXT: return 'skip-lang'
    s = strip(strip(s, 'lam-cta'), 'lam-cta-css')
    folder = os.path.basename(os.path.dirname(path))
    folder = 'vi' if folder == 'guides' else folder
    assert s.count('</head>') == 1 and s.count('<hr>\n  <footer>') == 1, path
    s = add_banner(s, path)
    s = s.replace('</head>', CSS + '\n</head>')
    s = s.replace('<hr>\n  <footer>', cta_html(lang, 'guides-' + folder, 'guides_index_' + folder.replace('-', '_')) + '  <hr>\n  <footer>')
    open(path, 'w', encoding='utf-8').write(s)
    return 'ok'

def process(path):
    s = open(path, encoding='utf-8').read()
    lang = re.search(r'<html lang="([^"]+)"', s).group(1)
    if lang not in TXT: return 'skip-lang'
    s = strip(strip(strip(s, 'lam-cta'), 'lam-ld'), 'lam-cta-css')
    slug = os.path.basename(path)[:-5]
    ct = ('guide-' + slug)[:40]
    ca = ('guide_' + slug.replace('-', '_'))[:60]
    h, sub, b1, b2 = TXT[lang]
    cta = ('<!--lam-cta-->\n  <aside class="lam-cta" aria-label="LAM">\n    <h2>%s</h2>\n    <p>%s</p>\n    <div class="btns">\n'
           '      <a href="%s" rel="noopener">%s</a>\n      <a href="%s" rel="noopener">%s</a>\n    </div>\n  </aside>\n<!--/lam-cta-->\n'
           % (h, sub, html.escape(APPLE.format(ct=ct)), b1, html.escape(PLAY.format(ca=ca)), b2))
    get = lambda pat: html.unescape(re.search(pat, s).group(1))
    ld = {'@context': 'https://schema.org', '@type': 'Article',
          'headline': get(r'<h1>(.*?)</h1>'), 'description': get(r'<meta name="description" content="([^"]*)"'),
          'inLanguage': lang, 'url': get(r'<link rel="canonical" href="([^"]*)"'),
          'mainEntityOfPage': get(r'<link rel="canonical" href="([^"]*)"'),
          'image': get(r'<meta property="og:image" content="([^"]*)"'),
          'author': {'@type': 'Organization', 'name': 'Brewkits', 'url': 'https://brewkits.dev'},
          'publisher': {'@type': 'Organization', 'name': 'Brewkits', 'url': 'https://brewkits.dev'}}
    ldb = '<!--lam-ld--><script type="application/ld+json">%s</script><!--/lam-ld-->\n' % json.dumps(ld, ensure_ascii=False).replace('</', '<\\/')
    assert s.count('</head>') == 1 and s.count('<hr>\n  <footer>') == 1, path
    s = add_banner(s, path)
    s = s.replace('</head>', CSS + '\n' + ldb + '</head>')
    s = s.replace('<hr>\n  <footer>', cta + '  <hr>\n  <footer>')
    open(path, 'w', encoding='utf-8').write(s)
    return 'ok'

res = {}
for p in sorted(glob.glob(ROOT + '/*.html') + glob.glob(ROOT + '/*/*.html')):
    if '--banner' in sys.argv:
        r = process_banner(p)
    elif os.path.basename(p) == 'index.html':
        r = 'index-' + process_index(p)
    elif '--index' in sys.argv:
        continue
    else:
        r = process(p)
    res[r] = res.get(r, 0) + 1
print(res)
