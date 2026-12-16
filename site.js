/* احسبها صح - سكربت مشترك: بانر الكوكيز + اختيار العملة */
(function () {
  'use strict';
  var GTM_ID = 'GTM-T3XSZ8RL', K_CONSENT = 'hasba_consent', K_CUR = 'hasba_cur';

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function addCss(t) { var s = document.createElement('style'); s.textContent = t; document.head.appendChild(s); }

  /* ---------------- بانر الكوكيز ---------------- */
  addCss('#ckb{position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#0a1a3c;color:#fff;font-family:inherit;font-size:14px;line-height:1.8;padding:12px 16px;box-shadow:0 -2px 12px rgba(0,0,0,.3);direction:rtl}' +
    '#ckb .in{max-width:900px;margin:0 auto;display:flex;gap:12px;align-items:center;flex-wrap:wrap}' +
    '#ckb p{margin:0;flex:1 1 280px}#ckb a{color:#ffc83d;text-decoration:underline}' +
    '#ckb button{font:inherit;font-weight:700;border-radius:10px;padding:8px 20px;cursor:pointer;border:2px solid #ffc83d;min-height:40px}' +
    '#ckb .ok{background:#ffc83d;color:#0a1a3c}#ckb .no{background:transparent;color:#fff}');

  function loadGTM() {
    if (window.google_tag_manager && window.google_tag_manager[GTM_ID]) return;
    (function (w, d, s, l, i) {
      w[l] = w[l] || []; w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
      j.async = true; j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', GTM_ID);
  }

  function clearAnalyticsCookies() {
    var host = location.hostname, parts = host.split('.'), doms = ['', host, '.' + host];
    if (parts.length > 2) doms.push('.' + parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^(_ga|_gid|_gat|_gcl)/.test(n)) {
        doms.forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  function closeBanner() {
    var b = document.getElementById('ckb');
    if (b) { b.parentNode.removeChild(b); document.body.style.paddingBottom = ''; }
  }

  function showBanner() {
    if (document.getElementById('ckb')) return;
    var b = document.createElement('div');
    b.id = 'ckb'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'إشعار ملفات الارتباط');
    b.innerHTML = '<div class="in"><p>بنستخدم ملفات الارتباط (Cookies) لتحليل الزيارات وتحسين الموقع، وممكن نعرض إعلانات مستقبلًا. تقدر ترفض وتكمل استخدام الحاسبات عادي. <a href="privacy.html">سياسة الخصوصية</a></p>' +
      '<button type="button" class="ok">موافق</button><button type="button" class="no">رفض</button></div>';
    document.body.appendChild(b);
    document.body.style.paddingBottom = b.offsetHeight + 'px';
    b.querySelector('.ok').addEventListener('click', function () { put(K_CONSENT, 'accepted'); closeBanner(); loadGTM(); });
    b.querySelector('.no').addEventListener('click', function () { put(K_CONSENT, 'declined'); closeBanner(); clearAnalyticsCookies(); });
  }

  /* ---------------- العملات ---------------- */
  var GROUPS = [
    ['مصر', [['EGP', 'جنيه', 2]]],
    ['دول الخليج', [['SAR', 'ريال سعودي', 2], ['AED', 'درهم إماراتي', 2], ['KWD', 'دينار كويتي', 3], ['QAR', 'ريال قطري', 2], ['BHD', 'دينار بحريني', 3], ['OMR', 'ريال عماني', 3]]],
    ['دول عربية أخرى', [['JOD', 'دينار أردني', 3], ['ILS', 'شيكل', 2], ['LBP', 'ليرة لبنانية', 0], ['IQD', 'دينار عراقي', 0], ['SYP', 'ليرة سورية', 0], ['YER', 'ريال يمني', 0], ['LYD', 'دينار ليبي', 3], ['TND', 'دينار تونسي', 3], ['DZD', 'دينار جزائري', 2], ['MAD', 'درهم مغربي', 2], ['SDG', 'جنيه سوداني', 2], ['SOS', 'شلن صومالي', 2], ['DJF', 'فرنك جيبوتي', 0], ['KMF', 'فرنك قمري', 0], ['MRU', 'أوقية موريتانية', 2]]],
    ['عملات أجنبية', [['USD', 'دولار أمريكي', 2], ['EUR', 'يورو', 2], ['GBP', 'جنيه إسترليني', 2], ['TRY', 'ليرة تركية', 2], ['CHF', 'فرنك سويسري', 2], ['JPY', 'ين ياباني', 0], ['CNY', 'يوان صيني', 2], ['CAD', 'دولار كندي', 2], ['AUD', 'دولار أسترالي', 2], ['INR', 'روبية هندية', 2]]]
  ];
  var BY = {};
  GROUPS.forEach(function (g) { g[1].forEach(function (c) { BY[c[0]] = { code: c[0], name: c[1], dec: c[2] }; }); });
  var cur = BY[get(K_CUR)] || BY.EGP;

  window.HasbaCur = {
    code: function () { return cur.code; },
    name: function () { return cur.name; },
    money: function (n) {
      if (!isFinite(n)) return '—';
      return Number(n).toLocaleString('en-US', { minimumFractionDigits: cur.dec, maximumFractionDigits: cur.dec });
    }
  };

  function applyCur() {
    var els = document.querySelectorAll('.cur');
    for (var i = 0; i < els.length; i++) els[i].textContent = cur.name;
  }

  /* يملأ أي قائمة عملة (select#curSel) فاضية، ويظبط القيمة المختارة ويحدّث التسميات */
  function fill() {
    var sels = document.querySelectorAll('select#curSel');
    for (var k = 0; k < sels.length; k++) {
      var sel = sels[k];
      if (!sel.options.length) {
        GROUPS.forEach(function (g) {
          var og = document.createElement('optgroup'); og.label = g[0];
          g[1].forEach(function (c) {
            var o = document.createElement('option'); o.value = c[0]; o.textContent = c[1] + ' (' + c[0] + ')';
            og.appendChild(o);
          });
          sel.appendChild(og);
        });
      }
      sel.value = cur.code;
    }
    applyCur();
  }
  window.HasbaCur.fill = fill;

  function pokeCalc() {
    var first = document.getElementById('amount') || document.getElementById('capital') || document.getElementById('curSel');
    if (first) first.dispatchEvent(new Event('input', { bubbles: true }));
  }

  /* تفويض الحدث (capture) علشان يشتغل مع القوائم اللي بتتبني بعد تحميل الصفحة، وقبل ما الحاسبة تعيد الحساب */
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || t.id !== 'curSel') return;
    cur = BY[t.value] || BY.EGP; put(K_CUR, cur.code); applyCur();
    var f = document.getElementById('amount') || document.getElementById('capital');
    if (f) f.dispatchEvent(new Event('input', { bubbles: true }));
  }, true);

  document.addEventListener('DOMContentLoaded', function () {
    if (!get(K_CONSENT)) showBanner();
    var cs = document.getElementById('cookieSettings');
    if (cs) cs.addEventListener('click', function (e) { e.preventDefault(); showBanner(); });
    fill();
    if (cur.code !== 'EGP') pokeCalc();
  });
})();
