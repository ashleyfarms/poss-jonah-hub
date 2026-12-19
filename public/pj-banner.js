/* Poss Jonah house banner for possjonah.com: 3-way rotation on each page load.
   1/3  Books from Poss Jonah (our own Amazon books, tag possjonah-20; never P.K. Jones)
   1/3  Poss Picks gear (Amazon affiliate, tag possjonah-20; text/icon only, no prices, no product photos)
   1/3  Adsterra 320x50 banner for possjonah.com (site 6295268, unit 32964700), mounted in an isolated
        srcdoc iframe so Adsterra's document.write works when injected after DOMContentLoaded.
   No cookies, no tracking. Reusable: put <div id="pj-banner"></div> where the banner should appear and add
   <script defer src="/pj-banner.js"></script>. Without the div, the banner is placed just before the footer.
   Force a branch for testing with ?pjbanner=books | gear | adsterra.
*/
(function () {
  'use strict';
  if (window.__pjBanner) return; window.__pjBanner = true;

  var TAG = 'possjonah-20';
  function amz(asin) { return 'https://www.amazon.com/dp/' + asin + '?tag=' + TAG; }

  /* Our own published books (ASINs checked live on Amazon, Dec 19 2026). */
  var BOOKS = [
    { icon: '\ud83d\udcd6', t: 'The Night Before Christmas', h: 'Picture book with Poss Jonah, plus the Nativity story', asin: 'B0HRR7WZMG' },
    { icon: '\ud83d\udcd6', t: "Paul's Journey", h: 'From chaser to messenger of Jesus, ages 8-12', asin: 'B0HTJBPKP6' },
    { icon: '\ud83d\udcd6', t: 'A Verse for Today', h: '365 days of verses with Poss Jonah, ages 5-10', asin: 'B0HT7S8V5P' },
    { icon: '\ud83d\udcd6', t: 'Possum Holler: Three Stories', h: 'A full-color picture book from the Holler', asin: 'B0HMJT12WV' },
    { icon: '\ud83c\udfa8', t: 'Possum Holler Coloring Book', h: 'Color the stories from the Holler', asin: 'B0HMJYDD7R' },
    { icon: '\u270f\ufe0f', t: 'Math with Poss: Counting 1-20', h: 'Kindergarten workbook to trace and count', asin: 'B0HQWH13HL' },
    { icon: '\u270f\ufe0f', t: 'Math with Poss: Adding & Subtracting', h: 'First-grade homeschool workbook', asin: 'B0HNG1PK9F' },
    { icon: '\ud83d\uddfa\ufe0f', t: 'Poss Explores the States', h: 'All 50 states and capitals', asin: 'B0HQWG43C2' },
    { icon: '\ud83d\udc26', t: 'Birds of the American South', h: '15 birds to meet and color', asin: 'B0HN9CDN1C' },
    { icon: '\u271d\ufe0f', t: 'Renewed Every Morning', h: 'A 365-day verse book for women', asin: 'B0HRRXTFL8' },
    { icon: '\ud83d\udc9b', t: 'The Farmer Next Door', h: 'A sweet small-town Southern romance by Alexis Desiree', asin: 'B0HTKDMHW4' },
    { icon: '\ud83d\udc9b', t: 'New Mercies', h: 'A small-town Southern Christian romance by Alexis Desiree', asin: 'B0HTKB3N81' }
  ];

  /* Poss Picks gear Al owns or uses (ASINs checked live on Amazon, Dec 19 2026). */
  var GEAR = [
    { icon: '\ud83c\udfa7', t: 'Arama USB Headset with Mic', h: 'The headset used for Poss Jonah voice takes', asin: 'B097P68MB4' },
    { icon: '\ud83c\udfcd\ufe0f', t: 'LS2 Focal Helmet Intercom + Camera', h: 'Bluetooth intercom with a built-in camera', asin: 'B0B5VSVGNG' },
    { icon: '\ud83d\udcf1', t: '7" Motorcycle CarPlay Screen', h: 'Wireless CarPlay and Android Auto for the bike', asin: 'B0DHVHB54J' },
    { icon: '\u26d1\ufe0f', t: 'LS2 Advant X Modular Helmet', h: 'Chin bar flips 180\u00b0, built-in sun shield', asin: 'B0C6VDCX9W' },
    { icon: '\ud83d\udd0b', t: 'NOCO Boost GB70 Jump Starter', h: '2000A lithium jump starter used in the shop', asin: 'B016UG6PWE' }
  ];

  var ADSTERRA_DOC =
    '<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body>' +
    '<scr' + 'ipt>atOptions = {\'key\' : \'444380b3d33bab1cfdccf771057d8881\',\'format\' : \'iframe\',\'height\' : 50,\'width\' : 320,\'params\' : {}};</scr' + 'ipt>' +
    '<scr' + 'ipt data-cfasync="false" src="https://bauval.org/22/444380b3d33bab1cfdccf771057d8881"></scr' + 'ipt>' +
    '</body></html>';

  var CSS =
    '.pj-bn-wrap{display:block;box-sizing:border-box;width:100%;margin:22px 0 6px;text-align:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
    '.pj-bn{box-sizing:border-box;display:flex;align-items:center;gap:10px;max-width:468px;min-height:58px;margin:0 auto;padding:7px 8px 7px 8px;border-radius:12px;background:#fff;border:1px solid #e6d3a8;box-shadow:0 1px 4px rgba(60,40,10,.10);color:#2b2118;text-align:left;position:relative}' +
    '.pj-bn-ad{justify-content:center;flex-direction:column;gap:2px;padding:6px;background:#fff;min-height:64px}' +
    '.pj-bn-ad iframe{display:block;width:320px;max-width:100%;height:50px;border:0}' +
    '.pj-bn-lbl{position:absolute;top:-9px;left:10px;font-size:10px;line-height:13px;padding:1px 6px;border-radius:6px;background:#f1e2bf;color:#6b5530;font-weight:600;letter-spacing:.02em}' +
    '.pj-bn-ad .pj-bn-lbl{left:auto;right:10px}' +
    '.pj-bn-ic{flex:0 0 auto;font-size:26px;line-height:1;width:38px;text-align:center}' +
    '.pj-bn-txt{flex:1 1 auto;min-width:0;display:block}' +
    '.pj-bn-t{display:block;font-size:13.5px;line-height:17px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.pj-bn-h{display:block;font-size:11.5px;line-height:15px;color:#6a5a48;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.pj-bn-btn{flex:0 0 auto;display:inline-block;font-size:12px;line-height:14px;font-weight:700;color:#fff!important;background:#b8651b;border-radius:9px;padding:8px 9px;text-decoration:none!important;white-space:nowrap}' +
    '.pj-bn-btn:focus-visible{outline:2px solid #2b2118;outline-offset:2px}' +
    '.pj-bn-cover{position:absolute;inset:0;border-radius:12px}' +
    '.pj-bn-disc{font-size:11px;line-height:14px;color:#6b6258;margin:6px auto 0;max-width:468px}' +
    '@media (max-width:359px){.pj-bn-h{display:none}.pj-bn-btn{font-size:11px;padding:7px 7px}}';

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function pickBranch() {
    try {
      var q = new URLSearchParams(location.search).get('pjbanner');
      if (q === 'books' || q === 'gear' || q === 'adsterra') return q;
    } catch (e) {}
    var r = Math.random();
    return r < 1 / 3 ? 'books' : r < 2 / 3 ? 'gear' : 'adsterra';
  }

  function houseCard(item, label, btnText) {
    var url = amz(item.asin);
    var box = el('div', 'pj-bn');
    box.appendChild(el('span', 'pj-bn-lbl', label));
    box.appendChild(el('span', 'pj-bn-ic', item.icon)).setAttribute('aria-hidden', 'true');
    var txt = el('span', 'pj-bn-txt');
    txt.appendChild(el('span', 'pj-bn-t', item.t));
    txt.appendChild(el('span', 'pj-bn-h', item.h));
    box.appendChild(txt);
    var a = el('a', 'pj-bn-btn', btnText);
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer sponsored';
    a.setAttribute('aria-label', item.t + ' on Amazon');
    box.appendChild(a);
    var cover = el('a', 'pj-bn-cover');
    cover.href = url; cover.target = '_blank'; cover.rel = 'noopener noreferrer sponsored';
    cover.tabIndex = -1; cover.setAttribute('aria-hidden', 'true');
    box.appendChild(cover);
    return box;
  }

  function adCard() {
    var box = el('div', 'pj-bn pj-bn-ad');
    box.appendChild(el('span', 'pj-bn-lbl', 'Advertisement'));
    var f = document.createElement('iframe');
    f.width = 320; f.height = 50; f.setAttribute('frameborder', '0'); f.setAttribute('scrolling', 'no');
    f.title = 'Advertisement'; f.loading = 'lazy';
    f.srcdoc = ADSTERRA_DOC;
    box.appendChild(f);
    return box;
  }

  function mount() {
    if (!document.body || document.querySelector('.pj-bn-wrap')) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var wrap = el('div', 'pj-bn-wrap');
    var branch = pickBranch();
    wrap.setAttribute('data-pj-banner', branch);
    if (branch === 'adsterra') {
      wrap.appendChild(adCard());
    } else if (branch === 'gear') {
      wrap.appendChild(houseCard(GEAR[Math.floor(Math.random() * GEAR.length)], 'Poss Picks \u00b7 Amazon affiliate link', 'See on Amazon \u2192'));
    } else {
      wrap.appendChild(houseCard(BOOKS[Math.floor(Math.random() * BOOKS.length)], 'Books from Poss Jonah', 'See on Amazon \u2192'));
    }
    if (branch !== 'adsterra') wrap.appendChild(el('p', 'pj-bn-disc', 'As an Amazon Associate, Poss Jonah earns from qualifying purchases.'));
    var slot = document.getElementById('pj-banner');
    if (slot) { slot.appendChild(wrap); return; }
    var foot = document.querySelector('footer');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(wrap, foot); else document.body.appendChild(wrap);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
