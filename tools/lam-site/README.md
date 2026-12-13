# LAM landing page generator (brewkits.dev/lam)

> **Since 29/11/2026 `static/lam/index.html` is edited by hand and is the source for three generated pages.**
> After ANY edit to `index.html` (copy, inline `PRICES`, scripts), run `node tools/lam-site/build_lang_pages.js`
> from the repo root, or `ja.html` / `ko.html` / `zh-tw.html` silently keep the old version (e.g. the 02/12 price
> revert). Since 13/12/2026 the landing page's script lives in `static/lam/lam-home.js`, shared by all four pages (each
> language page only carries a small inline `window.LAM_PAGE`); a change to that file needs no rebuild. Since 13/12/2026
> the generator reproduces the language pages exactly (guide links and list in the page's language, no USD price
> placeholders, no Vietnamese demo link, the page's own share image), so do not hand-edit `ja.html` / `ko.html` /
> `zh-tw.html`: change `index.html`, `lam-home.js` or `i18n/locales-extra.js` and rebuild. The comparison pages come from `build_compare_pages.js`; refresh its data from the App Store pages and
> the iTunes lookup API, with the date. `build.py` below is the stale pre-1.0.7 generator: do not run it.
>
> **Light / dark on the reading pages (29/11/2026):** guides, manual, privacy, terms, support and the comparison pages load
> `static/lam/read-theme.js` + `read-theme.css` (saved choice in localStorage `lam_theme`, else the phone's setting; light =
> the brand paper `#f3ecdf` with ink text and dark brass). The landing page and its generated ja / ko / zh-tw copies stay dark
> on purpose: black and brass is the brand, and the film samples and simulator are made for it. A NEW reading page needs
> `<script src="/lam/read-theme.js"></script><link rel="stylesheet" href="/lam/read-theme.css">` before `</head>`, and
> any colour it hard-codes (instead of the page's variables) needs an `html[data-theme="light"]` rule in `read-theme.css`.
>
> **Telling search engines about new or changed pages:** Google — Search Console (domain property brewkits.dev) →
> URL inspection → Request indexing. Bing, Naver and other IndexNow engines — POST the URLs with the key in
> `static/<key>.txt` (32 hex chars) to `https://api.indexnow.org/indexnow` and `https://searchadvisor.naver.com/indexnow`:
> `{"host":"brewkits.dev","key":"<key>","keyLocation":"https://brewkits.dev/<key>.txt","urlList":[...]}`.
> Bing Webmaster verification meta tag lives in `docusaurus.config.ts` (`msvalidate.01`); keep it.

Rebuilds `static/lam/index.html` for a release. `python3 build.py` from this folder.

- `index.orig.html` — the pre-1.0.3 page; its I18N/PRICES dictionaries and language bootstrap are kept verbatim.
- `patch_*.py` — per-language copy patched over those dictionaries (12 languages; the build asserts every
  language has the same keys).
- `app_text.json` — body tags and film stories extracted from the app's release sources (all 12 languages).
- `hues.json` — each body's `accentHue` from `CameraBody.kt`.
- `build.py` — catalogue lists (bodies, films, Pro flags) read from `release/1.0.3`; update them when the
  catalogue changes, and re-extract `app_text.json` from the release branch.

Expects `samples/film_sample_*.webp` and `icon-new.png` next to it (copied from the app's
`composeResources/drawable/` and `iosApp/.../AppIcon.appiconset/Icon-1024.png`); the built output already
contains them under `static/lam/`.

Only describe features that ship ON by default in the release (check `LamReleaseFlags.kt`).

## Share images and Smart App Banner (13/12/2026)

- `python3 tools/lam-site/build_og_images.py` draws a 1200×630 share image for every guide, comparison page, the
  manual and the ja/ko/zh-tw home pages into `static/lam/img/og/`, and points each page's `og:image` (and
  `twitter:image`, and a guide's Article JSON-LD) at it. `index.html` keeps the hand-made `img/og.jpg`; legal and
  support pages keep it too. Re-run after adding a guide or changing a title. `--images` redraws without touching HTML.
  It needs Pillow, fontTools and brotli. `build_compare_pages.js` and `build_lang_pages.js` already write the new paths.
- `python3 tools/lam-site/enhance_guides.py --banner` adds Safari's Smart App Banner to every guide page (the full and
  `--index` runs add it too).
- Press kit: `static/lam/press.html`, with `static/lam/press/lam-press-kit.zip` and `fact-sheet.txt`, built from site
  assets. Rebuild the ZIP by hand when the icon, screenshots or facts change.

