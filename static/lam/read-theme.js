/*
 * Light / dark switch for the LAM reading pages (guides, manual, privacy, terms, support, comparison). 29/11/2026.
 * Loaded in <head> (before first paint) so the saved or system theme is applied with no flash of the wrong one.
 * The choice is kept in localStorage ('lam_theme' = 'light' | 'dark'), the same kind of local-only setting as
 * 'lam_lang'; no cookie, nothing sent anywhere. With no saved choice it follows the phone's setting.
 * The landing page (/lam/) does not load this: it stays dark.
 */
(function () {
  'use strict';
  var KEY = 'lam_theme', root = document.documentElement;
  function saved() { try { var v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : ''; } catch (e) { return ''; } }
  function system() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'; }
  function current() { return saved() || system(); }

  var LABEL = {
    en: ['Switch to light theme', 'Switch to dark theme'],
    vi: ['Chuyển sang giao diện sáng', 'Chuyển sang giao diện tối'],
    ja: ['ライトテーマに切り替え', 'ダークテーマに切り替え'],
    ko: ['라이트 테마로 전환', '다크 테마로 전환'],
    'zh-TW': ['切換為淺色主題', '切換為深色主題'],
    zh: ['切换为浅色主题', '切换为深色主题']
  };
  function label(isLight) {
    var l = root.lang || 'en', set = LABEL[l] || LABEL[l.split('-')[0]] || LABEL.en;
    return isLight ? set[1] : set[0];
  }

  function apply(t) {
    root.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'light' ? '#f3ecdf' : '#0b0907');
    var b = document.querySelector('.lam-theme-btn');
    if (b) { var s = label(t === 'light'); b.setAttribute('aria-label', s); b.setAttribute('title', s); b.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false'); }
  }

  apply(current());

  // Follow the phone's setting live, but only while the reader has not chosen one.
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: light)'), onSys = function () { if (!saved()) apply(system()); };
    if (mq.addEventListener) mq.addEventListener('change', onSys); else if (mq.addListener) mq.addListener(onSys);
  }

  function mount() {
    if (document.querySelector('.lam-theme-btn')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'lam-theme-btn';
    b.innerHTML =
      '<svg class="ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>' +
      '<svg class="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    document.body.appendChild(b);
    apply(root.getAttribute('data-theme') || current());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
