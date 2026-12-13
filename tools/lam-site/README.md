# LAM landing page generator (brewkits.dev/lam)

> **Since 29/11/2026 `static/lam/index.html` is edited by hand and is the source for three generated pages.**
> After ANY edit to `index.html` (copy, inline `PRICES`, scripts), run `node tools/lam-site/build_lang_pages.js`
> from the repo root, or `ja.html` / `ko.html` / `zh-tw.html` silently keep the old version (e.g. the 02/12 price
> revert). Since 13/12/2026 the landing page's script lives in `static/lam/lam-home.js`, shared by all four pages (each
> language page only carries a small inline `window.LAM_PAGE`); a change to that file needs no rebuild. As of 13/12/2026
> `ja.html` / `ko.html` / `zh-tw.html` also hold hand edits the generator does not reproduce (the `guides/ja/` nav link,
> "supported phones" wording in the Lens Pack text), so read the diff before
> committing a rebuild. The comparison pages come from `build_compare_pages.js`; refresh its data from the App Store pages and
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
