/*!
 * LAM Cookieless Web Telemetry & Dynamic Store Attribution (Consent Mode v2)
 * Measurement ID: G-0CBSTBHS88 (Property: lam-camera 536768531 / Stream: LAM Website 16294022298)
 *
 * Privacy invariants (enforced before gtag.js loads):
 *  1. Zero browser cookies UNLESS the visitor allows them (2026-12-01, founder): default `analytics_storage: 'denied'`,
 *     `client_storage: 'none'`; only an explicit "Allow" in the consent bar (stored as `lam_stats_consent` = 'granted' in
 *     localStorage) grants `analytics_storage` so GA4 may set its first-party _ga cookie. `ad_storage` stays denied always.
 *  2. Zero advertising / cross-site signals (`ad_user_data: 'denied'`, `ad_personalization: 'denied'`, `allow_google_signals: false`).
 *  3. Zero PII or user-uploaded image data ever transmitted; query strings on `/lam/r/` are stripped from `page_location`.
 *  4. Only loads network `gtag.js` on production `brewkits.dev` (or when `?debug_ga=1` is explicitly passed for verification).
 */
(function (window, document) {
  'use strict';

  var MEASUREMENT_ID = 'G-0CBSTBHS88';
  var host = (window.location && window.location.hostname) || '';
  var search = (window.location && window.location.search) || '';
  var isProdHost = host === 'brewkits.dev' || /\.brewkits\.dev$/i.test(host);
  var isDebugGa = /[?&]debug_ga=1(?:&|$)/.test(search);
  var shouldLoadNetworkTag = isProdHost || isDebugGa;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // 1. Default Consent Mode v2 — strictly cookieless & ad-free BEFORE loading gtag.js
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'denied',
    personalization_storage: 'denied',
    security_storage: 'granted'
  });
  // A visitor who allowed analytics cookies earlier: grant storage BEFORE config so this page view counts the visitor.
  var CONSENT_KEY = 'lam_stats_consent';
  function storedConsent() {
    try { return window.localStorage.getItem(CONSENT_KEY) || ''; } catch (e) { return ''; }
  }
  var statsGranted = storedConsent() === 'granted';
  if (statsGranted) gtag('consent', 'update', { analytics_storage: 'granted' });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', false);
  gtag('js', new Date());

  // Sanitize page_location on /lam/r/ so shared recipe codes in ?c= are not logged as raw URLs
  var cleanPath = (window.location && window.location.pathname) || '/lam/';
  var cleanOrigin = (window.location && window.location.origin && window.location.origin !== 'null')
    ? window.location.origin
    : 'https://brewkits.dev';
  var refGuide = '';
  try {
    var qp = new URLSearchParams(search);
    refGuide = (qp.get('from_guide') || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 48);
  } catch (e) {}
  var cleanLocation = cleanOrigin + cleanPath + (refGuide ? ('?from_guide=' + refGuide) : '');

  function baseConfig(extra) {
    var cfg = {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: cleanLocation,
      page_path: cleanPath
    };
    // Cookieless until the visitor allows analytics cookies.
    if (!statsGranted) cfg.client_storage = 'none';
    if (extra) for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) cfg[k] = extra[k];
    return cfg;
  }
  gtag('config', MEASUREMENT_ID, baseConfig());

  if (shouldLoadNetworkTag) {
    var gs = document.createElement('script');
    gs.async = true;
    gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
    var firstScript = document.getElementsByTagName('script')[0];
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(gs, firstScript);
    } else if (document.head) {
      document.head.appendChild(gs);
    }
  }

  function cleanToken(v, maxLen) {
    return String(v == null ? '' : v)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_+-]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, maxLen || 40);
  }

  var STATE = {
    sim_body: 'rangefinder',
    sim_film: 'kodak_400',
    sim_recipe: '',
    stu_theme: 'noir',
    stu_skin: 'slate_blue',
    last_feature: refGuide ? ('guide_' + refGuide) : 'initial',
    flags: {}
  };

  function buildUtmContent() {
    var lang = cleanToken(document.documentElement.lang || 'en', 8) || 'en';
    var base = STATE.last_feature || ('lang_' + lang);
    var suffix = [];
    if (STATE.flags.upload) suffix.push('up');
    if (STATE.flags.cube) suffix.push('cube');
    if (STATE.flags.copy) suffix.push('copy');
    if (STATE.flags.push) suffix.push('push');
    var full = base + (suffix.length ? ('_' + suffix.join('_')) : '') + '_' + lang;
    return full.slice(0, 64);
  }

  function enrichPlayHref(href, utmContent) {
    if (!href || href.indexOf('play.google.com/store/apps/details') === -1) return href;
    try {
      var u = new URL(href);
      var rawRef = u.searchParams.get('referrer') || 'utm_source=website&utm_medium=landing&utm_campaign=cta';
      var refParams = new URLSearchParams(rawRef);
      if (!refParams.get('utm_source')) refParams.set('utm_source', 'website');
      refParams.set('utm_content', utmContent);
      u.searchParams.set('referrer', refParams.toString());
      return u.toString();
    } catch (e) {
      return href;
    }
  }

  function refreshStoreLinks() {
    var content = buildUtmContent();
    var links = document.querySelectorAll('a[href*="play.google.com/store/apps/details"]');
    for (var i = 0; i < links.length; i++) {
      links[i].href = enrichPlayHref(links[i].href, content);
    }
  }

  function track(eventName, params) {
    if (!eventName) return;
    var payload = {
      page_section: cleanPath,
      ui_lang: cleanToken(document.documentElement.lang || 'en', 8) || 'en'
    };
    if (params) {
      for (var k in params) {
        if (Object.prototype.hasOwnProperty.call(params, k) && params[k] !== undefined && params[k] !== null) {
          payload[k] = params[k];
        }
      }
    }
    gtag('event', eventName, payload);
  }

  function updateContext(patch, featureLabel) {
    if (patch) {
      for (var k in patch) {
        if (Object.prototype.hasOwnProperty.call(patch, k) && patch[k] != null) {
          STATE[k] = cleanToken(patch[k], 32);
        }
      }
    }
    if (featureLabel) STATE.last_feature = cleanToken(featureLabel, 44);
    refreshStoreLinks();
  }

  function markFlag(flagName) {
    if (flagName) {
      STATE.flags[flagName] = true;
      refreshStoreLinks();
    }
  }

  function inferPlacement(anchor) {
    if (!anchor) return 'unknown';
    var href = anchor.getAttribute('href') || '';
    var mCt = href.match(/[?&]ct=([^&#]+)/);
    if (mCt && mCt[1]) return cleanToken(decodeURIComponent(mCt[1]).replace(/^website_/, ''), 32);
    try {
      var u = new URL(href, cleanOrigin);
      var ref = u.searchParams.get('referrer');
      if (ref) {
        var rp = new URLSearchParams(ref);
        var camp = rp.get('utm_campaign');
        var med = rp.get('utm_medium');
        if (camp) return cleanToken((med && med !== 'landing' ? med + '_' : '') + camp, 32);
      }
    } catch (e) {}
    if (anchor.id) return cleanToken(anchor.id, 32);
    var sec = anchor.closest('section[id], header, footer');
    if (sec) return cleanToken(sec.id || sec.tagName, 32);
    return 'cta';
  }

  // Which web price the visitor saw (28/11): the Black Friday window lives in /lam/promo.json and index.html exposes the
  // active one as window.activePromo(). 'none' outside a window or on pages without prices.
  function promoTag() {
    try {
      var p = typeof window.activePromo === 'function' ? window.activePromo() : null;
      return p ? cleanToken((p.label || 'sale') + '_' + (p.percent || ''), 32) : 'none';
    } catch (e) { return 'none'; }
  }

  function wireAutoEvents() {
    refreshStoreLinks();

    if (refGuide) {
      track('guide_referral_landing', { guide_slug: refGuide });
    }

    // Tag internal Guide -> /lam/ links with ?from_guide=<slug> ONLY on trusted user click (never mutate static/rendered
    // DOM href on load, which caused Googlebot to crawl 75 duplicate /lam/?from_guide=... alternate canonical URLs).
    if (cleanPath.indexOf('/lam/guides/') === 0) {
      var langMatch = cleanPath.match(/^\/lam\/guides\/(en|ja|ko|zh-tw)\//);
      var guideLang = langMatch ? langMatch[1] : 'vi';
      var slug = cleanToken(cleanPath.replace(/^\/lam\/guides\/(?:(?:en|ja|ko|zh-tw)\/)?/, '').replace(/\.html$/, '') || 'index', 40);
      track('guide_view', { guide_slug: slug, guide_lang: guideLang });
      var homeLinks = document.querySelectorAll('a[href="/lam/"], a[href="../"], a[href="../../"]');
      for (var i = 0; i < homeLinks.length; i++) {
        (function (hl) {
          var rawH = hl.getAttribute('href') || '';
          hl.addEventListener('click', function (e) {
            if (e && e.isTrusted && rawH === '/lam/') {
              hl.setAttribute('href', '/lam/?from_guide=' + encodeURIComponent(slug));
            }
            track('guide_to_landing_click', { guide_slug: slug, transport_type: 'beacon' });
          });
        })(homeLinks[i]);
      }
    }

    // Delegated Store Download CTA tracking (works across index, manual, guides, recipe share)
    function handleStoreClick(e) {
      if (e.type === 'auxclick' && e.button !== 1) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.href || '';
      var store = '';
      if (href.indexOf('apps.apple.com/app/id6773256954') !== -1) store = 'app_store';
      else if (href.indexOf('play.google.com/store/apps/details') !== -1 && href.indexOf('dev.brewkits.lam') !== -1) store = 'play_store';
      if (!store) return;

      if (store === 'play_store') {
        a.href = enrichPlayHref(href, buildUtmContent());
      }
      var placement = inferPlacement(a);
      track('click_download', {
        event_category: 'conversion',
        event_label: store + '_' + placement,
        store: store,
        placement: placement,
        utm_content: buildUtmContent(),
        sim_body: STATE.sim_body,
        sim_film: STATE.sim_film,
        sim_recipe: STATE.sim_recipe || 'custom',
        stu_theme: STATE.stu_theme,
        stu_skin: STATE.stu_skin,
        promo: promoTag(),
        transport_type: 'beacon'
      });
    }
    document.addEventListener('click', handleStoreClick, true);

    // Navigation clicks (28/11): in-page anchors (nav bar, pricing "see all" links) and links to the other LAM pages,
    // so the funnel shows WHAT a visitor read before a download click. Store links are handled above.
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var raw = a.getAttribute('href') || '';
      if (raw.charAt(0) === '#') {
        var target = cleanToken(raw.slice(1), 32) || 'top';
        var from = a.closest('#stickyNav') ? 'nav' : (a.closest('section[id]') ? cleanToken(a.closest('section[id]').id, 24) : 'page');
        if (target === 'boothpack' || target === 'foodpack' || target === 'concertpack') updateContext(null, 'pack_' + target.replace('pack', ''));
        track('web_nav_click', { target: target, from: from });
        return;
      }
      var u;
      try { u = new URL(a.href, cleanOrigin); } catch (err) { return; }
      if (u.origin !== cleanOrigin && !/brewkits\.dev$/i.test(u.hostname)) return;
      if (u.pathname.indexOf('/lam/') !== 0) return;
      track('web_link_click', { target_path: u.pathname.slice(0, 80), transport_type: 'beacon' });
    }, true);
    document.addEventListener('auxclick', handleStoreClick, true);

    // Passive Scroll Depth Milestones (50% and 90%, once per page load)
    var fired50 = false, fired90 = false;
    window.addEventListener('scroll', function () {
      if (fired50 && fired90) return;
      var doc = document.documentElement;
      var scrollable = (doc.scrollHeight || 0) - (window.innerHeight || 0);
      if (scrollable <= 120) return;
      var pct = ((window.scrollY || window.pageYOffset || 0) / scrollable) * 100;
      if (!fired50 && pct >= 50) {
        fired50 = true;
        track('web_scroll_depth', { percent_scrolled: 50 });
      }
      if (!fired90 && pct >= 90) {
        fired90 = true;
        track('web_scroll_depth', { percent_scrolled: 90 });
      }
    }, { passive: true });

    // Section Visibility Funnel (Landing #sections & Manual .msec)
    if ('IntersectionObserver' in window) {
      var seenSections = {};
      var secIo = new IntersectionObserver(function (entries) {
        for (var j = 0; j < entries.length; j++) {
          var ent = entries[j];
          if (!ent.isIntersecting) continue;
          var sid = ent.target.id;
          if (sid && !seenSections[sid]) {
            seenSections[sid] = true;
            track('web_section_view', { section_id: cleanToken(sid, 32) });
            secIo.unobserve(ent.target);
          }
        }
      }, { threshold: 0.25 });
      var secs = document.querySelectorAll('section[id], .msec[id]');
      for (var s = 0; s < secs.length; s++) secIo.observe(secs[s]);
    }

    // FAQ <details> open tracking
    var faqItems = document.querySelectorAll('#faq details');
    for (var f = 0; f < faqItems.length; f++) {
      (function (det, idx) {
        det.addEventListener('toggle', function () {
          if (!det.open) return;
          var qSpan = det.querySelector('[data-i18n]');
          var qKey = qSpan ? qSpan.getAttribute('data-i18n') : ('faq_' + (idx + 1));
          track('faq_open', { faq_key: cleanToken(qKey, 24) });
        });
      })(faqItems[f], f);
    }
  }

  // ── Consent bar (2026-12-01) ──────────────────────────────────────────────────────────────────────
  // Asked once; until answered, and after "No thanks", the page keeps the cookieless pings above. A "Cookie settings" link is
  // added to the page footer so the choice can be changed at any time. Copy in the 5 languages the site ships static pages in.
  var CONSENT_COPY = {
    en: { body: 'LAM uses analytics cookies only if you allow them, to count visits and returning readers. Without them we still count anonymous page views, with no cookies.', yes: 'Allow', no: 'No thanks', policy: 'Privacy', settings: 'Cookie settings' },
    vi: { body: 'LAM chỉ dùng cookie thống kê khi bạn cho phép, để đếm lượt ghé và người quay lại. Nếu không, trang vẫn chỉ đếm lượt xem ẩn danh, không cookie.', yes: 'Cho phép', no: 'Không, cảm ơn', policy: 'Quyền riêng tư', settings: 'Cài đặt cookie' },
    ja: { body: 'LAMは、許可された場合のみ分析用Cookieを使い、訪問数と再訪問を数えます。許可しない場合も、Cookieなしの匿名ページビューのみを計測します。', yes: '許可する', no: '許可しない', policy: 'プライバシー', settings: 'Cookie設定' },
    ko: { body: 'LAM은 허용하신 경우에만 분석 쿠키를 사용해 방문 수와 재방문을 셉니다. 허용하지 않으면 쿠키 없이 익명 페이지 조회만 집계합니다.', yes: '허용', no: '허용 안 함', policy: '개인정보', settings: '쿠키 설정' },
    zh: { body: 'LAM 僅在您允許時使用分析 Cookie，用來計算造訪次數與回訪讀者。若不允許，仍只會以無 Cookie 的匿名方式計算頁面瀏覽。', yes: '允許', no: '不允許', policy: '隱私權', settings: 'Cookie 設定' }
  };
  function consentCopy() {
    var l = ((document.documentElement && document.documentElement.lang) || 'en').toLowerCase();
    if (l.indexOf('vi') === 0) return CONSENT_COPY.vi;
    if (l.indexOf('ja') === 0) return CONSENT_COPY.ja;
    if (l.indexOf('ko') === 0) return CONSENT_COPY.ko;
    if (l.indexOf('zh') === 0) return CONSENT_COPY.zh;
    return CONSENT_COPY.en;
  }
  function privacyHref() {
    var p = cleanPath;
    var base = p.indexOf('/lam/') === 0 ? '/lam/' : '/';
    var vi = ((document.documentElement && document.documentElement.lang) || '').toLowerCase().indexOf('vi') === 0;
    return base + 'privacy.html#website' + (vi ? '-vi' : '');
  }
  // Withdrawing consent must also remove what was already stored: GA4 keeps its first-party `_ga` / `_ga_<id>` cookies
  // after `analytics_storage` flips to denied (2026-12-02, QA review). Expire them on every domain GA may have used
  // (host, .host and each parent), the same way for a fresh "No" and for a visitor who said "No" before this existed.
  function clearAnalyticsCookies() {
    try {
      var names = document.cookie.split(';').map(function (c) { return c.split('=')[0].trim(); })
        .filter(function (n) { return n === '_ga' || n.indexOf('_ga_') === 0 || n === '_gid' || n.indexOf('_gat') === 0; });
      if (!names.length) return;
      var host = window.location.hostname, parts = host.split('.'), domains = ['', host, '.' + host];
      for (var i = 1; i < parts.length - 1; i++) domains.push('.' + parts.slice(i).join('.'));
      names.forEach(function (n) {
        domains.forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
      });
    } catch (e) {}
  }
  function setConsent(granted) {
    try { window.localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied'); } catch (e) {}
    if (!granted) clearAnalyticsCookies();
    if (granted && !statsGranted) {
      statsGranted = true;
      gtag('consent', 'update', { analytics_storage: 'granted' });
      // Re-apply config without client_storage:'none' so the cookie can be set; no second page_view.
      gtag('config', MEASUREMENT_ID, baseConfig({ send_page_view: false }));
    } else if (!granted && statsGranted) {
      statsGranted = false;
      gtag('consent', 'update', { analytics_storage: 'denied' });
      gtag('config', MEASUREMENT_ID, baseConfig({ send_page_view: false }));
    }
    track('cookie_consent', { choice: granted ? 'granted' : 'denied' });
  }
  function updateConsentBarText(bar) {
    if (!bar) return;
    var c = consentCopy();
    bar.setAttribute('aria-label', c.settings);
    var textSpan = bar.querySelector('[data-lam-consent="body"]');
    if (textSpan) textSpan.textContent = c.body + ' ';
    var policyLink = bar.querySelector('[data-lam-consent="policy"]');
    if (policyLink) {
      policyLink.textContent = c.policy;
      policyLink.href = privacyHref();
    }
    var noBtn = bar.querySelector('[data-lam-consent="no"]');
    if (noBtn) noBtn.textContent = c.no;
    var yesBtn = bar.querySelector('[data-lam-consent="yes"]');
    if (yesBtn) yesBtn.textContent = c.yes;
  }
  function refreshConsentUi() {
    var settingsLink = document.getElementById('lam-consent-settings');
    if (settingsLink) settingsLink.textContent = consentCopy().settings;
    updateConsentBarText(document.getElementById('lam-consent'));
  }
  function removeConsentBar(bar) {
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    if (document.body.hasAttribute('data-lam-pad')) {
      document.body.style.paddingBottom = document.body.getAttribute('data-lam-pad');
      document.body.removeAttribute('data-lam-pad');
    }
  }
  // First paint stays clean: the bar asks only once the visitor has scrolled a little or after 6 s. Nothing depends on it - analytics
  // run without cookies until "Allow" - so showing it a moment later changes no data flow, it only stops it covering the hero buttons.
  function scheduleConsentBar() {
    var done = false;
    function show() { if (done) return; done = true; window.removeEventListener('scroll', onScroll); showConsentBar(); }
    function onScroll() { if ((window.pageYOffset || document.documentElement.scrollTop || 0) > 80) show(); }
    window.addEventListener('scroll', onScroll, { passive: true });
    setTimeout(show, 6000);
  }
  function showConsentBar() {
    var existing = document.getElementById('lam-consent');
    if (existing) { updateConsentBarText(existing); return; }
    var c = consentCopy();
    var bar = document.createElement('div');
    bar.id = 'lam-consent';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-live', 'polite');
    bar.setAttribute('aria-label', c.settings);
    // Compact on phones (2026-12-02, measured on an iPhone 14 Pro Max: the 14 px / 14 px-padding bar was ~140 pt tall and
    // covered the hero download button): smaller type, tighter padding, two equal-width buttons.
    var compact = (window.innerWidth || 1024) <= 480;
    bar.style.cssText = 'position:fixed;left:50%;bottom:' + (compact ? '10' : '16') + 'px;transform:translateX(-50%);z-index:2147483000;' +
      'width:calc(100% - ' + (compact ? '20' : '32') + 'px);max-width:560px;box-sizing:border-box;padding:' + (compact ? '10px 12px' : '14px 16px') + ';border-radius:12px;' +
      'background:#1A1712;border:1px solid #3C3424;color:#EDE6D8;font:' + (compact ? '13px/1.4' : '14px/1.45') + ' system-ui,-apple-system,sans-serif;' +
      'box-shadow:0 8px 28px rgba(0,0,0,.45)';
    var p = document.createElement('p');
    // Explicit colour/size: page CSS (e.g. the light compare pages' `p{color:…}`) must not repaint the bar's text.
    p.style.cssText = 'margin:0 0 ' + (compact ? '8' : '10') + 'px;color:#EDE6D8;font-size:' + (compact ? '13' : '14') + 'px;line-height:' + (compact ? '1.4' : '1.45') + ';text-align:left';
    var bodySpan = document.createElement('span');
    bodySpan.setAttribute('data-lam-consent', 'body');
    bodySpan.textContent = c.body + ' ';
    p.appendChild(bodySpan);
    var a = document.createElement('a');
    a.setAttribute('data-lam-consent', 'policy');
    a.href = privacyHref();
    a.textContent = c.policy;
    a.style.cssText = 'color:#D9B65A;text-decoration:underline';
    p.appendChild(a);
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;justify-content:' + (compact ? 'stretch' : 'flex-end') + ';flex-wrap:wrap';
    function btn(label, primary, granted, roleKey) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-lam-consent', roleKey);
      b.textContent = label;
      b.style.cssText = 'min-height:40px;padding:8px 16px;border-radius:8px;cursor:pointer;font:inherit;font-weight:600;' + (compact ? 'flex:1;' : '') +
        (primary ? 'background:#D9B65A;color:#14110C;border:1px solid #D9B65A' : 'background:transparent;color:#EDE6D8;border:1px solid #5A4F3C');
      b.addEventListener('click', function () { setConsent(granted); removeConsentBar(bar); });
      return b;
    }
    row.appendChild(btn(c.no, false, false, 'no'));
    row.appendChild(btn(c.yes, true, true, 'yes'));
    bar.appendChild(p);
    bar.appendChild(row);
    document.body.appendChild(bar);
    // The bar is fixed, so without room under the page the last lines (footer, legal links) could never be scrolled clear of it.
    if (!document.body.hasAttribute('data-lam-pad')) {
      document.body.setAttribute('data-lam-pad', document.body.style.paddingBottom || '');
      var cur = parseFloat(window.getComputedStyle(document.body).paddingBottom) || 0;
      document.body.style.paddingBottom = (cur + bar.offsetHeight + 16) + 'px';
    }
  }
  function addSettingsLink() {
    var foot = document.querySelector('footer');
    if (!foot || document.getElementById('lam-consent-settings')) return;
    var c = consentCopy();
    var link = document.createElement('a');
    link.id = 'lam-consent-settings';
    link.href = '#';
    link.textContent = c.settings;
    link.style.cssText = 'display:inline-block;margin-top:8px;color:inherit;opacity:.8;text-decoration:underline;font-size:.9em';
    link.addEventListener('click', function (e) { e.preventDefault(); showConsentBar(); });
    var wrap = document.createElement('div');
    wrap.appendChild(link);
    foot.appendChild(wrap);
  }
  var langObserverBound = false;
  function initConsent() {
    addSettingsLink();
    var answer = storedConsent();
    if (answer === 'denied') clearAnalyticsCookies();
    if (answer !== 'granted' && answer !== 'denied') scheduleConsentBar();
    if (!langObserverBound && typeof MutationObserver === 'function' && document.documentElement) {
      langObserverBound = true;
      new MutationObserver(function () { refreshConsentUi(); }).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang']
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireAutoEvents);
    document.addEventListener('DOMContentLoaded', initConsent);
  } else {
    wireAutoEvents();
    initConsent();
  }

  window.LamTelemetry = {
    track: track,
    showConsent: showConsentBar,
    refreshConsent: refreshConsentUi,
    updateContext: updateContext,
    markFlag: markFlag,
    refreshStoreLinks: refreshStoreLinks,
    state: STATE
  };
})(window, document);
