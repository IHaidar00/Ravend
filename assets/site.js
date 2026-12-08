/* RAVEND site behaviour (v9). Inlined into every page by src/build.mjs together with window.RAVEND data.
   Everything here is progressive enhancement: without JS every button is still a working wa.me link. */
(function () {
  'use strict';
  var R = window.RAVEND || {};
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var $ = function (s, el) { return (el || d).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || d).querySelectorAll(s)); };
  var rp = function (n) { return 'Rp' + Number(n).toLocaleString('id-ID'); };
  var waUrl = function (lines, num) { return 'https://wa.me/' + (num || R.wa[0]) + '?text=' + encodeURIComponent(['Halo RAVEND,'].concat(lines).join('\n')); };
  var svc = function (id) { return (R.svc || []).filter(function (s) { return s.id === id; })[0]; };
  var priceText = function (s) { return s.p ? (s.f ? 'mulai ' : '') + s.p + (s.u ? ' ' + s.u : '') : 'sesuai kebutuhan'; };
  var leadApi = (d.querySelector('meta[name="lead-api"]') || {}).content;
  var sendLead = function (payload) {
    if (!leadApi) return;
    try {
      payload.halaman = location.pathname.split('/').pop() || 'index.html';
      fetch(leadApi, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload), keepalive: true}).catch(function () {});
    } catch (e) { /* the WhatsApp link still works */ }
  };

  /* ---------- header: scrolled state, mobile menu, Layanan dropdown ---------- */
  var hdr = $('#hdr');
  var onScroll = function () { if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, {passive: true}); onScroll();

  var menuBtn = $('#menuBtn'), nav = $('#nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') !== 'true';
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      d.body.classList.toggle('menu-open', open);
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { if (d.body.classList.contains('menu-open')) menuBtn.click(); }); });
  }
  $$('.dd').forEach(function (dd) {
    var btn = $('.dd-btn', dd);
    var set = function (v) { btn.setAttribute('aria-expanded', String(v)); dd.classList.toggle('open', v); };
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(btn.getAttribute('aria-expanded') !== 'true'); });
    d.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
    dd.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
  });

  /* ---------- service pages: sub-nav highlight + order card variants ---------- */
  var sub = $('.subnav');
  if (sub && 'IntersectionObserver' in window) {
    var links = $$('a', sub);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, {rootMargin: '-30% 0px -60% 0px'});
    links.forEach(function (a) { var t = $(a.getAttribute('href')); if (t) io.observe(t); });
  }
  var order = $('[data-order]');
  if (order) {
    var sel = $('[data-variant]', order), from = order.getAttribute('data-file');
    var update = function () {
      var s = svc(sel.value); if (!s) return;
      var price = $('[data-price]', order);
      price.innerHTML = s.p ? '<span class="from">' + (s.f ? 'mulai ' : '') + '</span><b class="num">' + s.p + '</b>' + (s.u ? '<span class="unit"> ' + s.u + '</span>' : '') : '<b class="num sk">Sesuai kebutuhan</b>';
      var mp = $('[data-mbar-price]'); if (mp) mp.textContent = s.p || 'Sesuai kebutuhan';
      var mf = $('[data-mbar-from]'); if (mf) mf.textContent = s.p && s.f ? 'mulai dari' : 'harga';
      var href = waUrl(['saya mau pesan ' + s.n + '.', '(dari halaman ' + from + ' di website)']);
      $$('[data-order-wa]').forEach(function (a) { a.href = href; });
    };
    if (sel) sel.addEventListener('change', update);
  }

  /* ---------- price list: search, category chips, order builder ---------- */
  var pl = $('[data-pl]');
  if (pl) {
    var q = $('[data-q]', pl), chips = $$('.chip', pl), rows = $$('.pl-row', pl), groups = $$('.pl-group', pl), empty = $('[data-empty]', pl);
    var cur = 'all';
    var filter = function () {
      var term = (q.value || '').trim().toLowerCase(), shown = 0;
      rows.forEach(function (r) {
        var ok = (cur === 'all' || r.getAttribute('data-c') === cur) && (!term || r.getAttribute('data-text').indexOf(term) > -1);
        r.hidden = !ok; if (ok) shown++;
      });
      groups.forEach(function (g) { g.hidden = !$$('.pl-row', g).some(function (r) { return !r.hidden; }); });
      empty.hidden = shown > 0;
    };
    var setCat = function (c, push) {
      cur = c;
      chips.forEach(function (ch) { var on = ch.getAttribute('data-cat') === c; ch.classList.toggle('on', on); ch.setAttribute('aria-pressed', String(on)); });
      filter();
      if (push && history.replaceState) history.replaceState(null, '', c === 'all' ? '#daftar' : '#k-' + c);
    };
    chips.forEach(function (ch) { ch.addEventListener('click', function () { setCat(ch.getAttribute('data-cat'), true); }); });
    q.addEventListener('input', filter);
    var hash = location.hash.replace('#k-', '');
    if (chips.some(function (ch) { return ch.getAttribute('data-cat') === hash; })) setCat(hash, false);

    // order builder
    var sum = $('[data-sum]'), list = $('[data-sum-list]'), send = $('[data-sum-send]'), nameIn = $('[data-sum-name]');
    var picked = {}; // id -> qty
    var render = function () {
      var ids = Object.keys(picked), total = 0, open = 0;
      list.innerHTML = '';
      ids.forEach(function (id) {
        var s = svc(id), qty = picked[id], li = d.createElement('li');
        if (s.v) total += s.v * qty; else open++;
        li.innerHTML = '<span>' + s.n + (s.u ? ' <em class="num">× ' + qty + '</em>' : '') + '</span><span class="num">' + (s.v ? rp(s.v * qty) : 'sesuai kebutuhan') + '</span>';
        list.appendChild(li);
      });
      $('[data-sum-count]').textContent = ids.length;
      $('[data-sum-empty]').hidden = ids.length > 0;
      $('[data-sum-total]').hidden = total === 0;
      $('[data-sum-fine]').hidden = ids.length === 0;
      $('[data-sum-amount]').textContent = rp(total);
      var op = $('[data-sum-open]'); op.hidden = !open; op.textContent = '+ ' + open + ' layanan dengan harga sesuai kebutuhan';
      $('[data-sum-clear]').hidden = ids.length === 0;
      var hint = $('[data-sum-hint]'), combo = R.pkg && R.pkg.combo.every(function (id) { return picked[id]; }) && !picked[R.pkg.alt];
      hint.hidden = !combo;
      if (combo) { var alt = svc(R.pkg.alt); hint.textContent = 'Ada ' + alt.n + ' seharga ' + alt.p + ' untuk kombinasi ini.'; }
      sum.classList.toggle('has', ids.length > 0);
      send.classList.toggle('is-off', ids.length === 0);
      send.setAttribute('aria-disabled', String(ids.length === 0));
      var nm = (nameIn.value || '').trim().slice(0, 60);
      var lines = ['saya mau pesan:'].concat(ids.map(function (id, i) { var s = svc(id); return (i + 1) + '. ' + s.n + (s.u ? ' (' + picked[id] + ' produk)' : '') + ' — ' + priceText(s); }));
      if (total) lines.push('Estimasi mulai dari ' + rp(total) + ' (dari daftar harga website).');
      if (nm) lines.push('Nama: ' + nm);
      send.href = ids.length ? waUrl(lines) : waUrl(['saya mau konsultasi.']);
    };
    rows.forEach(function (r) {
      var cb = $('[data-pick]', r), qty = $('[data-qty]', r), id = r.getAttribute('data-svc');
      cb.addEventListener('change', function () {
        if (cb.checked) picked[id] = 1; else delete picked[id];
        r.classList.toggle('sel', cb.checked);
        if (qty) { qty.hidden = !cb.checked; $('[data-q-val]', qty).textContent = '1'; }
        render();
      });
      if (qty) {
        var step = function (dlt) { picked[id] = Math.max(1, Math.min(50, (picked[id] || 1) + dlt)); $('[data-q-val]', qty).textContent = picked[id]; render(); };
        $('[data-dec]', qty).addEventListener('click', function () { step(-1); });
        $('[data-inc]', qty).addEventListener('click', function () { step(1); });
      }
    });
    nameIn.addEventListener('input', render);
    send.addEventListener('click', function (e) {
      if (!Object.keys(picked).length) { e.preventDefault(); $('[data-q]').focus(); return; }
      sendLead({jenis: 'daftar-harga', nama: nameIn.value, layanan: Object.keys(picked).map(function (id) { return {id: id, jumlah: picked[id]}; })});
    });
    $('[data-sum-clear]').addEventListener('click', function () {
      picked = {};
      rows.forEach(function (r) { var cb = $('[data-pick]', r); cb.checked = false; r.classList.remove('sel'); var qy = $('[data-qty]', r); if (qy) qy.hidden = true; });
      render();
    });
    var tog = $('[data-sum-toggle]');
    tog.addEventListener('click', function () { var o = tog.getAttribute('aria-expanded') !== 'true'; tog.setAttribute('aria-expanded', String(o)); sum.classList.toggle('expanded', o); });
    render();
  }

  /* ---------- CV / PT Perorangan / PT chooser ---------- */
  var quiz = $('[data-quiz]');
  if (quiz && R.quiz) {
    var steps = $$('.quiz-step', quiz), res = $('[data-result]', quiz), back = $('[data-back]', quiz);
    var path = []; // [{step, answer, label}]
    var show = function (id) {
      steps.forEach(function (s) { s.hidden = s.getAttribute('data-step') !== id; });
      res.hidden = true; back.hidden = path.length === 0;
      var st = $('[data-step="' + id + '"] h2', quiz); if (st && path.length) { st.setAttribute('tabindex', '-1'); st.focus(); }
    };
    var form = function (file) { return (R.forms || []).filter(function (f) { return f.file === file; })[0]; };
    var finish = function (key) {
      var r = R.quiz[key];
      steps.forEach(function (s) { s.hidden = true; });
      var answers = path.map(function (p) { return p.label; }).join('; ');
      res.innerHTML = '<p class="label">Paling sesuai dengan jawaban Anda</p><h2>' + r.title + '</h2>' +
        '<ul class="ticks">' + r.reasons.map(function (x) { return '<li><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>' + x + '</span></li>'; }).join('') + '</ul>' +
        (r.note ? '<p class="order-note"><span>' + r.note + '</span></p>' : '') +
        '<div class="res-forms">' + r.forms.map(function (f) { var fm = form(f); return '<a class="res-form" href="' + f + '"><b>' + fm.n + '</b><span class="num">mulai ' + fm.from + '</span><span class="go">Lihat detail</span></a>'; }).join('') + '</div>' +
        '<div class="acts"><a class="btn btn-w" rel="noopener" data-quiz-wa href="' + waUrl(['saya sedang memilih bentuk usaha.', 'Jawaban saya: ' + answers + '.', 'Hasil di website: ' + r.title + '.', 'Mohon sarannya.']) + '">Tanyakan via WhatsApp</a><button type="button" class="btn btn-o" data-restart>Ulangi</button></div>' +
        '<p class="src">Hasil ini gambaran umum berdasarkan jawaban Anda, bukan nasihat hukum. Konsultasikan dulu sebelum memutuskan.</p>';
      res.hidden = false; back.hidden = false; res.focus();
      $('[data-restart]', res).addEventListener('click', function () { path = []; show('q1'); });
      $('[data-quiz-wa]', res).addEventListener('click', function () { sendLead({jenis: 'pilih-bentuk-usaha', jawaban: answers, hasil: r.title}); });
    };
    var next = {
      q1: {sendiri: 'q2a', bersama: 'q2b'},
      q2a: {umk: 'ptp', menengah: 'pt1', ragu: 'cek'},
      q2b: {pma: 'pma', lokal: 'q3'},
      q3: {terbatas: 'pt2', sekutu: 'cv', ragu2: 'dua'},
    };
    steps.forEach(function (st) {
      var id = st.getAttribute('data-step');
      $$('button[data-a]', st).forEach(function (b) {
        b.addEventListener('click', function () {
          var to = next[id][b.getAttribute('data-a')];
          path.push({step: id, label: b.textContent.trim()});
          if (R.quiz[to]) finish(to); else show(to);
        });
      });
    });
    back.addEventListener('click', function () { var last = path.pop(); show(last ? last.step : 'q1'); });
  }

  /* ---------- contact composer: the button is a plain link whose wa.me text follows the fields ---------- */
  var comp = $('[data-composer]');
  if (comp) {
    var link = $('[data-composer-send]', comp);
    var build = function () {
      var f = comp.elements, nm = f.nama.value.trim().slice(0, 60), s = svc(f.layanan.value), msg = f.text.value.trim().slice(0, 800);
      var to = (comp.querySelector('input[name="ke"]:checked') || {}).value || R.wa[0];
      var lines = [];
      if (nm) lines.push('saya ' + nm + '.');
      lines.push(s ? 'saya mau tanya soal ' + s.n + ' (' + priceText(s) + ').' : 'saya mau konsultasi.');
      if (msg) lines.push(msg);
      link.href = waUrl(lines, to);
      return {jenis: 'kontak', nama: nm, layanan: s ? [{id: s.id, jumlah: 1}] : [], pesan: msg};
    };
    comp.addEventListener('input', build);
    comp.addEventListener('change', build);
    comp.addEventListener('submit', function (e) { e.preventDefault(); link.click(); });
    link.addEventListener('click', function () { sendLead(build()); });
    build();
  }
})();
