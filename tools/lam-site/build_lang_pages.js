#!/usr/bin/env node
/*
 * Static language landing pages for the LAM website (29/11/2026).
 *
 * Why: /lam/ is one page whose text is swapped by JavaScript (?lang=ja …) and whose canonical is always
 * https://brewkits.dev/lam/. Search engines therefore treat every ?lang= variant as a duplicate of the English
 * page, so people searching in Japanese, Korean or Traditional Chinese (the markets that pay) never see it.
 *
 * What: for each language below, write static/lam/<file> from static/lam/index.html with
 *   - the page's own <html lang>, <title>, description, Open Graph, canonical and JSON-LD url/description;
 *   - every [data-i18n] element pre-filled with that language's text (readable without JavaScript);
 *   - that language's dictionary inlined so applyLang() never falls back to English;
 *   - boot language forced to the page language (only an explicit ?lang= overrides it), and re-applied once the
 *     deferred locales-extra.js adds the film / body / lens texts;
 *   - App Store campaign tokens ct=website_* renamed ct=website_<code>_* so App Store Connect splits them per page.
 * The pages sit next to index.html, so every relative asset path keeps working unchanged.
 *
 * index.html is the single source: edit it, then run `node tools/lam-site/build_lang_pages.js`.
 * (Do not confuse with tools/lam-site/build.py, which is stale and must not be run.)
 */
'use strict';
const fs = require('fs');
const path = require('path');

const LAM = path.join(__dirname, '..', '..', 'static', 'lam');
const BASE = 'https://brewkits.dev/lam/';

/** Languages that get a static page. code = key in I18N; file = output; tok = ct= suffix; og = og:locale. */
const PAGES = [
  { code: 'ja', file: 'ja.html', tok: 'ja', og: 'ja_JP', hreflang: 'ja', compare: 'compare-ja.html', compareLabel: 'アプリ比較' },
  { code: 'ko', file: 'ko.html', tok: 'ko', og: 'ko_KR', hreflang: 'ko', compare: 'compare-ko.html', compareLabel: '앱 비교' },
  { code: 'zh-TW', file: 'zh-tw.html', tok: 'tw', og: 'zh_TW', hreflang: 'zh-Hant', compare: 'compare-zh-tw.html', compareLabel: 'App 比較' },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => esc(s).replace(/"/g, '&quot;');

/** Replace exactly one occurrence of `from`; fail loudly if index.html changed shape. */
function once(src, from, to, what) {
  const n = src.split(from).length - 1;
  if (n !== 1) throw new Error(`${what}: expected 1 match, found ${n}`);
  return src.replace(from, () => to);
}

function main() {
  const src = fs.readFileSync(path.join(LAM, 'index.html'), 'utf8');
  const i18nLine = src.split('\n').find((l) => l.startsWith('var I18N = '));
  const I18N = JSON.parse(i18nLine.slice('var I18N = '.length).replace(/;\s*$/, ''));
  const sandbox = {};
  new Function('window', fs.readFileSync(path.join(LAM, 'i18n', 'locales-extra.js'), 'utf8'))(sandbox);
  const EXTRA = sandbox.LAM_EXTRA_I18N;
  const en = I18N.en;

  for (const p of PAGES) {
    // footCompare is newer than locales-extra.js; its label for these three pages lives here.
    const dict = Object.assign({}, EXTRA[p.code], { footCompare: p.compareLabel });
    const d = Object.assign({}, en, dict);
    const url = BASE + p.file;
    const title = `${d.appName} — ${d.tagMain}`;
    let out = src;

    // ── head ──
    out = once(out, '<html lang="en">', `<html lang="${p.code}">`, 'html lang');
    out = out.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
    out = out.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escAttr(d.tagSub)}">`);
    out = once(out, `<link rel="canonical" href="${BASE}">`, `<link rel="canonical" href="${url}">`, 'canonical');
    out = out.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escAttr(d.appName)}">`);
    out = out.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escAttr(d.tagMain + ' ' + d.tagSub)}">`);
    out = once(out, `<meta property="og:url" content="${BASE}">`, `<meta property="og:url" content="${url}">\n<meta property="og:locale" content="${p.og}">`, 'og:url');
    out = out.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escAttr(d.appName)}">`);
    out = out.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escAttr(d.tagMain)}">`);
    out = out.replace(/("@type":"MobileApplication","name":"[^"]*","alternateName":"LAM","url":)"[^"]*"/, `$1${JSON.stringify(url)}`);
    out = out.replace(/("image":"https:\/\/brewkits\.dev\/lam\/img\/og\.jpg","description":)"[^"]*"/, `$1${JSON.stringify(d.tagSub)}`);

    // ── body text, readable without JavaScript ──
    let filled = 0;
    out = out.replace(/(<([a-zA-Z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, _old, close) => {
      if (d[key] == null) return m;
      filled++;
      return open + esc(d[key]) + close;
    });

    // ── script: inline this language, force it at boot, re-apply after the deferred bundle hydrates ──
    out = once(out, "var ALL_LANGS = ", `var LAM_PAGE_LANG = ${JSON.stringify(p.code)};\nvar ALL_LANGS = `, 'ALL_LANGS');
    out = once(out, '\nwindow.__hydrateLamExtraLocales = function () {',
      `\nI18N[LAM_PAGE_LANG] = Object.assign({}, I18N.en, ${JSON.stringify(dict)});\nwindow.__hydrateLamExtraLocales = function () {`,
      'hydrate');
    // The deferred bundle rebuilds I18N[lang] from its own data; keep this page's extra label after it does.
    out = once(out, '      I18N[l] = Object.assign({}, I18N.en, window.LAM_EXTRA_I18N[l]);\n',
      `      I18N[l] = Object.assign({}, I18N.en, window.LAM_EXTRA_I18N[l]);\n      if (l === LAM_PAGE_LANG) I18N[l].footCompare = ${JSON.stringify(p.compareLabel)};\n`,
      'hydrate label');
    out = once(out, 'id="footCompareLink" href="compare.html"', `id="footCompareLink" href="${p.compare}"`, 'compare link');
    out = once(out,
      "var initial = (ALL_LANGS.indexOf(q) >= 0 ? q : null) || (ALL_LANGS.indexOf(saved) >= 0 ? saved : null) || (ALL_LANGS.indexOf(nav) >= 0 ? nav : 'en');",
      "var initial = (ALL_LANGS.indexOf(q) >= 0 ? q : null) || LAM_PAGE_LANG;",
      'boot');
    out = once(out, '  applyLang(initial);\n', '  applyLang(initial);\n  window._pendingLang = initial;\n', 'boot apply');

    // ── App Store campaign token per page ──
    const tokBefore = (out.match(/ct=website_/g) || []).length;
    out = out.replace(/ct=website_/g, `ct=website_${p.tok}_`);

    fs.writeFileSync(path.join(LAM, p.file), out);
    console.log(`${p.file}: ${filled} texts pre-filled, ${tokBefore} store tokens -> website_${p.tok}_*, ${out.length} bytes`);
  }
}

main();
