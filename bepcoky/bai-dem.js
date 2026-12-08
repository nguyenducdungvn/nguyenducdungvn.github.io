/* =====================================================================
   BẾP CÔ KỸ – LƯỢT XEM, THẢ TIM, CHIA SẺ CHO MỌI BÀI (07/12/2026)
   Dùng chung cho bài kiến thức, kiểm chứng, làm đẹp, nhật ký bếp, đồ em dùng.

   Cách gắn vào một trang bài:
     <div data-bai-dem="kt-vo-gao"></div>            ← thanh 👁 lượt xem · ♥ thả tim · chia sẻ
     <script src="/bai-dem.js" defer></script>
   Tùy chọn trên thẻ: data-title (tên bài khi chia sẻ), data-url (link chia sẻ),
   data-loi (một câu nhắn nhỏ đứng trước các nút, vd "Bài có ích thì thả tim nhé").
   Mấy thanh cùng mã bài trên một trang tự khớp số với nhau, chỉ đếm 1 lượt xem.

   Trên thẻ danh sách: <span data-bai-so="kt-vo-gao"></span> → hiện "👁 120 ♥ 8".
   Danh sách vẽ lại bằng JS thì gọi BaiDem.dien(khung) sau khi vẽ.
   Trong hộp đọc bài (nhật ký): BaiDem.gan(el, {id, title, url}).

   Mã bài: kt-<tên> kiến thức · kc-<tên> kiểm chứng · ld-<tên> làm đẹp ·
           nk-<mã #bai=> nhật ký · do-<tên> đồ em dùng.
   Số liệu ở Worker bep-dem (_dem/worker.js): /post/view, /post/like, /post/stats.
   Không lưu tên, email, IP: mỗi máy chỉ có một mã ngẫu nhiên (bep_vid) do trình duyệt tạo.
   Worker lỗi: tim vẫn bấm được và nhớ trong máy (localStorage), số lượt xem tạm ẩn.
   ===================================================================== */
(function () {
  if (window.BaiDem) return;
  var CF = window.BEP_CONFIG || {};
  var API = (CF.counterUrl || 'https://bep-dem.nddzungx.workers.dev').replace(/\/$/, '');
  var doc = document;
  var ID_RE = /^[a-z0-9-]{3,80}$/;

  /* ---------- lưu trong máy ---------- */
  var ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var vidTam = null;
  function vid() {
    var v = ls.get('bep_vid');
    if (!v || !/^[a-z0-9]{8,40}$/i.test(v)) {
      v = vidTam || (Date.now().toString(36) + Math.random().toString(36).slice(2, 12));
      vidTam = v; ls.set('bep_vid', v);
    }
    return v;
  }
  function chuanId(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd')
      .toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
  }
  function fmt(n) { n = +n || 0; return n >= 10000 ? (Math.round(n / 100) / 10).toLocaleString('vi-VN') + 'k' : n.toLocaleString('vi-VN'); }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function post(p, b) {
    return fetch(API + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw r; return r.json(); });
  }

  /* ---------- kiểu dáng (tự chèn, theo màu từng trang, có chế độ tối) ---------- */
  var st = doc.createElement('style');
  st.textContent = [
    '.bd{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:14px 0;position:relative;font-size:15px}',
    '.bd-loi{flex-basis:100%;margin:0 0 2px;color:var(--mute,#6d5a50);font-size:14.5px}',
    '.bd-xem{display:inline-flex;align-items:center;gap:6px;color:var(--mute,#6d5a50);padding:0 6px 0 2px;min-height:40px}',
    '.bd-xem[hidden]{display:none}',
    '.bd-xem svg,.bd-so svg{width:18px;height:18px;flex:none}',
    '.bd button{font:inherit;cursor:pointer;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 14px;border-radius:999px;',
    ' border:1.5px solid var(--line,#efdcc4);background:var(--card,#fff);color:var(--ink,#2a1a14)}',
    '.bd button:hover{border-color:var(--red,#c62a1e)}',
    '.bd button:focus-visible{outline:3px solid var(--red,#c62a1e);outline-offset:2px}',
    '.bd-tim .tim{color:var(--red,#c62a1e);font-size:18px;line-height:1;transition:transform .2s}',
    '.bd-tim[aria-pressed="true"]{background:var(--red,#c62a1e);border-color:var(--red,#c62a1e);color:#fff}',
    '.bd-tim[aria-pressed="true"] .tim{color:#fff}',
    '.bd-tim.no .tim{animation:bd-no .45s ease}',
    '@keyframes bd-no{40%{transform:scale(1.45)}100%{transform:scale(1)}}',
    '.bd-menu{position:absolute;z-index:50;top:100%;left:0;margin-top:6px;display:flex;flex-direction:column;min-width:220px;padding:6px;border-radius:14px;',
    ' background:var(--card,#fff);border:1px solid var(--line,#efdcc4);box-shadow:0 12px 30px rgba(0,0,0,.18)}',
    '.bd-menu[hidden]{display:none}',
    'dialog .bd-menu{top:auto;bottom:100%;margin:0 0 6px}',
    '.bd-menu a,.bd-menu button{all:unset;cursor:pointer;padding:11px 12px;border-radius:10px;color:var(--ink,#2a1a14);font-size:15px}',
    '.bd-menu a:hover,.bd-menu button:hover,.bd-menu a:focus-visible,.bd-menu button:focus-visible{background:var(--paper,#fff3e1)}',
    '.bd-bao{flex-basis:100%;min-height:0;font-size:14px;color:var(--leaf,#2f7a3e)}',
    '.bd-bao:empty{display:none}',
    '.bd-so{display:inline-flex;align-items:center;vertical-align:middle;gap:10px;font-size:13px;color:var(--mute,#6d5a50);font-weight:500}',
    '.bd-so span{display:inline-flex;align-items:center;gap:4px;padding:0!important;font-size:inherit!important;color:inherit!important}',
    '.bd-so .h{color:var(--red,#c62a1e)!important}',
    '.bd-so svg{width:15px;height:15px}',
    '.bd-so:empty{display:none}',
    '@media(prefers-reduced-motion:reduce){.bd-tim.no .tim{animation:none}}'
  ].join('\n');
  (doc.head || doc.documentElement).appendChild(st);

  var MAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';

  /* ---------- trạng thái từng bài (mấy thanh cùng mã thì dùng chung) ---------- */
  var BAI = {};
  function bai(id) {
    if (!BAI[id]) BAI[id] = { views: null, likes: null, on: ls.get('bep_tim_' + id) === '1', thanh: [], daXem: false };
    return BAI[id];
  }
  function ve(id) {
    var b = BAI[id];
    b.thanh = b.thanh.filter(function (el) { return el.isConnected && el.getAttribute('data-bai-dem') === id; });
    b.thanh.forEach(function (el) {
      var x = el.querySelector('.bd-xem'), t = el.querySelector('.bd-tim'), n = el.querySelector('.bd-tim .n');
      if (b.views != null) { x.hidden = false; x.querySelector('b').textContent = fmt(b.views); x.setAttribute('aria-label', b.views + ' lượt xem'); }
      n.textContent = b.likes != null ? (b.likes > 0 ? fmt(b.likes) : 'Thả tim') : (b.on ? 'Đã thả tim' : 'Thả tim');
      t.setAttribute('aria-pressed', b.on ? 'true' : 'false');
      t.setAttribute('aria-label', (b.on ? 'Bỏ tim' : 'Thả tim') + (b.likes != null ? ', ' + b.likes + ' tim' : ''));
    });
    if (b.views != null) {
      CACHE[id] = { views: b.views, likes: b.likes };
      doc.querySelectorAll('[data-bai-so="' + id + '"]').forEach(function (el) { el.innerHTML = soHtml(CACHE[id]); });
    }
  }

  /* ---------- gắn thanh vào một khung ---------- */
  function gan(el, o) {
    if (!el) return;
    o = o || {};
    var id = chuanId(o.id || el.getAttribute('data-bai-dem'));
    if (!ID_RE.test(id)) return;
    var title = o.title || el.getAttribute('data-title') || (doc.querySelector('h1') || {}).textContent || doc.title;
    var can = doc.querySelector('link[rel=canonical]');
    var url = o.url || el.getAttribute('data-url') || (can && !o.hash ? can.href : location.origin + location.pathname + (o.hash || ''));
    var loi = o.loi != null ? o.loi : el.getAttribute('data-loi');
    title = String(title).trim();
    el.className = (el.className.replace(/\bbd\b/g, '') + ' bd').trim();
    el.setAttribute('data-bai-dem', id);
    el.innerHTML = (loi ? '<p class="bd-loi">' + esc(loi) + '</p>' : '') +
      '<span class="bd-xem" hidden>' + MAT + '<b>0</b> lượt xem</span>' +
      '<button type="button" class="bd-tim" aria-pressed="false"><span class="tim" aria-hidden="true">♥</span><span class="n">Thả tim</span></button>' +
      '<button type="button" class="bd-chia" aria-expanded="false" aria-haspopup="true"><span aria-hidden="true">↗</span>Chia sẻ</button>' +
      '<div class="bd-menu" hidden>' +
        (navigator.share ? '<button type="button" data-a="may">Gửi qua Zalo, Messenger…</button>' : '') +
        '<a data-a="fb" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '">Chia sẻ lên Facebook</a>' +
        '<button type="button" data-a="chep">Chép link (dán vào Zalo)</button>' +
      '</div><span class="bd-bao" role="status"></span>';

    var b = bai(id);
    b.thanh.push(el);
    ve(id);

    var tim = el.querySelector('.bd-tim'), chia = el.querySelector('.bd-chia'), menu = el.querySelector('.bd-menu'), bao = el.querySelector('.bd-bao');
    function noi(t) { bao.textContent = t; clearTimeout(bao._t); bao._t = setTimeout(function () { bao.textContent = ''; }, 3000); }
    function chep() {
      var xong = function () { noi('Đã chép link. Mở Zalo, dán vào tin nhắn là gửi được ạ.'); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(xong, cu);
      else cu();
      function cu() {
        var t = doc.createElement('textarea'); t.value = url; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0';
        doc.body.appendChild(t); t.select();
        var ok = false; try { ok = doc.execCommand('copy'); } catch (e) {}
        t.remove(); ok ? xong() : window.prompt('Chép link bài:', url);
      }
    }

    tim.addEventListener('click', function () {
      b.on = !b.on; ls.set('bep_tim_' + id, b.on ? '1' : '0');
      if (b.likes != null) b.likes = Math.max(0, b.likes + (b.on ? 1 : -1));
      ve(id);
      if (b.on) b.thanh.forEach(function (x) { var t = x.querySelector('.bd-tim'); t.classList.remove('no'); void t.offsetWidth; t.classList.add('no'); });
      post('/post/like', { slug: id, vid: vid(), on: b.on }).then(function (d) { if (d && d.likes != null) { b.likes = d.likes; b.views = d.views; ve(id); } }).catch(function () {});
    });
    chia.addEventListener('click', function (e) {
      e.stopPropagation();
      // Điện thoại: mở thẳng bảng chia sẻ của máy (có Zalo, Messenger…)
      if (navigator.share && matchMedia('(pointer:coarse)').matches) {
        navigator.share({ title: title, text: title + ' – Bếp Cô Kỹ', url: url }).then(function () { daChia(id); }).catch(function () {});
        return;
      }
      var mo = menu.hidden;
      doc.querySelectorAll('.bd-menu').forEach(function (m) { m.hidden = true; });
      doc.querySelectorAll('.bd-chia').forEach(function (c) { c.setAttribute('aria-expanded', 'false'); });
      menu.hidden = !mo; chia.setAttribute('aria-expanded', mo ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      var a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'may') navigator.share({ title: title, text: title + ' – Bếp Cô Kỹ', url: url }).then(function () { daChia(id); }).catch(function () {});
      if (a.dataset.a === 'chep') { chep(); daChia(id); }
      if (a.dataset.a === 'fb') daChia(id);
      menu.hidden = true; chia.setAttribute('aria-expanded', 'false');
    });

    // đếm 1 lượt xem cho bài (mỗi lần mở trang/hộp đọc; Worker tự bỏ lượt trùng trong ngày)
    if (!b.daXem || o.xemLai) {
      b.daXem = true;
      post('/post/view', { slug: id, vid: vid() }).then(function (d) {
        b.views = d.views; b.likes = d.likes;
        // máy đã thả tim lúc Worker lỗi → gửi bù; Worker nhớ tim mà máy quên → hiện lại
        if (d.liked) { b.on = true; ls.set('bep_tim_' + id, '1'); }
        else if (b.on) post('/post/like', { slug: id, vid: vid(), on: true }).then(function (x) { if (x && x.likes != null) { b.likes = x.likes; ve(id); } }).catch(function () {});
        ve(id);
      }).catch(function () {});
    }
  }
  function daChia() { /* để sau: đếm lượt chia sẻ nếu anh muốn */ }

  doc.addEventListener('click', function (e) {
    if (e.target.closest('.bd')) return;
    doc.querySelectorAll('.bd-menu').forEach(function (m) { m.hidden = true; });
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') doc.querySelectorAll('.bd-menu:not([hidden])').forEach(function (m) { m.hidden = true; e.stopPropagation(); });
  }, true);

  /* ---------- số nhỏ trên thẻ danh sách ---------- */
  var CACHE = {}, choLay = {}, hen = null;
  function soHtml(s) {
    if (!s || (!s.views && !s.likes)) return '';
    return '<span aria-label="' + (s.views || 0) + ' lượt xem">' + MAT + fmt(s.views) + '</span>' +
      (s.likes ? '<span aria-label="' + s.likes + ' tim"><span class="h" aria-hidden="true">♥</span>' + fmt(s.likes) + '</span>' : '');
  }
  function dien(khung) {
    var ds = (khung || doc).querySelectorAll('[data-bai-so]'), can = [];
    ds.forEach(function (el) {
      var id = chuanId(el.getAttribute('data-bai-so'));
      el.classList.add('bd-so');
      if (CACHE[id]) el.innerHTML = soHtml(CACHE[id]); else if (ID_RE.test(id)) { can.push(id); choLay[id] = 1; }
    });
    if (can.length && !hen) hen = setTimeout(lay, 30);
  }
  function lay() {
    hen = null;
    var ids = Object.keys(choLay); choLay = {};
    for (var i = 0; i < ids.length; i += 100) (function (nhom) {
      fetch(API + '/post/stats?slugs=' + nhom.join(','), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (d) {
        nhom.forEach(function (id) { if (!CACHE[id] || CACHE[id].views == null) CACHE[id] = d[id] || { views: 0, likes: 0 }; });
        doc.querySelectorAll('[data-bai-so]').forEach(function (el) { var id = chuanId(el.getAttribute('data-bai-so')); if (nhom.indexOf(id) >= 0) el.innerHTML = soHtml(CACHE[id]); });
      }).catch(function () {});
    })(ids.slice(i, i + 100));
  }

  function chay() {
    doc.querySelectorAll('[data-bai-dem]').forEach(function (el) { if (!el.classList.contains('bd')) gan(el); });
    dien(doc);
  }
  window.BaiDem = { gan: gan, dien: dien, id: chuanId };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', chay); else chay();
})();
