// RAVEND website generator v6. Run from outputs/ravend-website:  node src/build.mjs
// Optional env: RAVEND_SITE_URL=https://example.id  (enables canonical, sitemap.xml, robots.txt, absolute OG image)
//               RAVEND_LEAD_API=/api/permintaan      (front end also posts requests to src/server.mjs)
// Edit src/data.mjs (facts) or this file (layout), never the generated HTML.
import {writeFileSync, readFileSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';
import {raven, heroScene, spot, stepArt, doodleArrow} from './art.mjs';
import {BRAND, CATS, S, PAGES, STEPS, DELIVER_PENDIRIAN, DOCS_PENDIRIAN, DOCS_NIB, FORMS, COMPARE, COMPARE_AFTER, UMK, RISK, RISK_SRC, FAQ_BIAYA_PIHAK3, FACT_AMOUNTS, toNumber} from './data.mjs';
import {esc, wa, waMsg, cat, svc, page, ic, label, intro, priceLine, btnWA, ticks, faq, crumbs, steps, WA1} from './ui.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = (process.env.RAVEND_SITE_URL || '').replace(/\/$/, '');
const LEAD_API = process.env.RAVEND_LEAD_API || '';
const SITE_JS = readFileSync(join(OUT, 'assets', 'site.js'), 'utf8');
// cache-busting: style.css is cached for a week, so its URL carries a content hash
const CSS_V = createHash('sha256').update(readFileSync(join(OUT, 'assets', 'style.css'))).digest('hex').slice(0, 10);

/* ---------- client data (prices for the order builder and quiz) ---------- */
const CLIENT = {
  wa: BRAND.wa.map(w => w.num),
  svc: S.map(s => ({id: s.id, n: s.n, c: s.c, p: s.p || null, v: toNumber(s.p), f: !!s.f, u: s.u || null, page: s.page})),
  cats: CATS.map(c => ({id: c.id, t: c.t, note: c.note || null})),
  pkg: {combo: ['nib', 'npwp-pribadi'], alt: 'paket-nib-npwp'},
  forms: FORMS,
  // Quiz outcomes: each reason restates a row of COMPARE / UMK in data.mjs.
  quiz: {
    ptp: {forms: ['pt-perorangan.html'], title: 'PT Perorangan', reasons: ['Bisa didirikan oleh satu orang WNI, khusus untuk usaha mikro dan kecil.', 'Badan hukum: tanggung jawab terbatas sebesar saham, seperti PT.', 'Bisa memakai PPh final 0,5% tanpa batas waktu (PP 20/2026).'], note: 'PT Perorangan wajib diubah menjadi PT biasa jika pemegang sahamnya lebih dari satu atau usahanya tidak lagi memenuhi kriteria mikro dan kecil.'},
    pt1: {forms: ['pendirian-pt.html'], title: 'PT', reasons: ['PT Perorangan khusus untuk usaha mikro dan kecil.', 'PT didirikan oleh minimal dua orang pendiri, jadi Anda perlu setidaknya satu pendiri lain.', 'Badan hukum: tanggung jawab pemegang saham terbatas sebesar sahamnya.']},
    cek: {forms: ['pt-perorangan.html', 'pendirian-pt.html'], title: 'Cek skala usaha dulu', reasons: ['Jika usaha Anda mikro atau kecil, PT Perorangan bisa didirikan sendiri.', 'Jika sudah menengah, pilihannya PT dengan minimal dua orang pendiri.', 'Kriteria modal dan penjualan ada di tabel skala usaha di halaman ini.']},
    pma: {forms: ['pendirian-pt.html'], title: 'PT', reasons: ['Penanaman modal asing wajib berbentuk PT.', 'Badan hukum: investor masuk lewat saham.', 'Didirikan oleh minimal dua orang pendiri.']},
    pt2: {forms: ['pendirian-pt.html'], title: 'PT', reasons: ['Badan hukum: tanggung jawab pemegang saham terbatas sebesar sahamnya.', 'Cocok untuk bisnis yang ingin tumbuh bersama investor.', 'Modal dasar ditentukan para pendiri; minimal 25% dari modal dasar disetor.']},
    cv: {forms: ['pendirian-cv.html'], title: 'CV', reasons: ['Didirikan dua orang atau lebih: sekutu aktif dan sekutu pasif.', 'Bukan badan hukum: sekutu aktif menanggung sampai harta pribadi, sekutu pasif sebatas modalnya.', 'Cocok untuk usaha bersama partner dengan peran yang jelas.'], note: 'CV baru tidak bisa memakai PPh final 0,5% (PP 20/2026).'},
    dua: {forms: ['pendirian-cv.html', 'pendirian-pt.html'], title: 'CV atau PT', reasons: ['CV: sekutu aktif dan pasif, bukan badan hukum, sekutu aktif menanggung sampai harta pribadi.', 'PT: badan hukum, tanggung jawab pemegang saham terbatas sebesar sahamnya.', 'CV dan PT baru sama-sama tidak bisa memakai PPh final 0,5% (PP 20/2026).']},
  },
};
// The hash must cover the exact text between <script> and </script>, including the leading newline.
const INLINE = `\nwindow.RAVEND=${JSON.stringify(CLIENT)};\n${SITE_JS}`;
const INLINE_HASH = 'sha256-' + createHash('sha256').update(INLINE).digest('base64');

/* ---------- colour coding (presentation only; palette in DESIGN.md) ---------- */
const HUE = {'nib-npwp.html': 'blue', 'pt-perorangan.html': 'red', 'pendirian-cv.html': 'amber', 'pendirian-pt.html': 'green', 'sertifikasi-produk.html': 'green', 'perubahan-perusahaan.html': 'blue', 'perizinan-proyek.html': 'amber'};
const CAT_HUE = {basic: 'blue', pendirian: 'red', produk: 'green', perusahaan: 'blue', proyek: 'amber'};

/* ---------- document shell ---------- */
const ALL_FILES = [];
const abs = f => `${SITE_URL}/${f === 'index.html' ? '' : f}`;
const head = ({file, title, desc, crumbsLd, faqLd}) => {
  const org = {'@context': 'https://schema.org', '@type': 'Organization', name: BRAND.name, description: BRAND.tagline, email: BRAND.email, sameAs: [BRAND.ig.url],
    contactPoint: BRAND.wa.map(w => ({'@type': 'ContactPoint', telephone: '+' + w.num, contactType: 'customer service', availableLanguage: 'id'})), ...(SITE_URL ? {url: SITE_URL, logo: `${SITE_URL}/assets/ravend-mascot.png`} : {})};
  const ld = [org];
  if (crumbsLd) ld.push({'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbsLd.map(([n, h], i) => ({'@type': 'ListItem', position: i + 1, name: n.replace(/&amp;/g, '&'), ...(SITE_URL ? {item: abs(h)} : {})}))});
  if (faqLd && faqLd.length) ld.push({'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqLd.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&')}}))});
  return `<!DOCTYPE html>
<!-- Generated by src/build.mjs. Edit the generator or src/data.mjs, not this file. -->
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="claude:search" content="${esc(desc + ' Halaman situs RAVEND bertema gelap navy; setiap tombol pesan membuka WhatsApp dengan pesan yang sudah terisi.')}">
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0a0f1c">
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="RAVEND">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${SITE_URL ? `<meta property="og:url" content="${abs(file)}">\n<meta property="og:image" content="${SITE_URL}/assets/ravend-mascot.png">\n<link rel="canonical" href="${abs(file)}">\n` : ''}${LEAD_API ? `<meta name="lead-api" content="${esc(LEAD_API)}">\n` : ''}<link rel="preload" href="assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" href="assets/ravend-mascot.png">
<link rel="stylesheet" href="assets/style.css?v=${CSS_V}">
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>`;
};

const NAV_GROUPS = [['mulai', 'Memulai usaha'], ['jalan', 'Produk & perusahaan']];
const header = cur => {
  const inSvc = cur === 'layanan.html' || PAGES.some(p => p.file === cur);
  const ac = f => cur === f ? ' aria-current="page"' : '';
  return `
<a class="skip" href="#isi">Lewati ke isi</a>
<header class="hdr" id="hdr">
 <div class="wrap hdr-in">
  <a href="index.html" class="logo" aria-label="RAVEND, ke beranda"><img src="assets/ravend-mascot.png" alt="" width="30" height="30"><span>RAVEND</span></a>
  <nav class="nav" id="nav" aria-label="Menu utama">
   <div class="dd">
    <button type="button" class="dd-btn${inSvc ? ' cur' : ''}" aria-expanded="false" aria-controls="dd-layanan">Layanan ${ic('chev')}</button>
    <div class="dd-menu" id="dd-layanan">
     <div class="dd-cols">${NAV_GROUPS.map(([g, t]) => `
      <div><p class="label">${t}</p>${PAGES.filter(p => p.group === g).map(p => `
       <a href="${p.file}"${ac(p.file)}><b>${p.nav}</b><small>${p.from ? `mulai ${p.from}${p.unit ? ' ' + p.unit : ''}` : 'harga sesuai kebutuhan'}</small></a>`).join('')}
      </div>`).join('')}
     </div>
     <div class="dd-foot"><a href="layanan.html"${ac('layanan.html')}>${ic('list')}Semua layanan &amp; harga</a><a href="bentuk-usaha.html">${ic('arrow')}Bantu pilih CV, PT Perorangan, atau PT</a></div>
    </div>
   </div>
   <a href="layanan.html#daftar">Harga</a>
   <a href="bentuk-usaha.html"${ac('bentuk-usaha.html')}>Pilih bentuk usaha</a>
   <a href="faq.html"${ac('faq.html')}>FAQ</a>
   <a href="kontak.html"${ac('kontak.html')}>Kontak</a>
  </nav>
  <div class="hdr-r">
   ${btnWA(waMsg(['saya mau konsultasi.']), 'Konsultasi gratis', 'btn btn-w btn-sm')}
   <button class="menu-btn" id="menuBtn" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="nav">${ic('menu', 'ic i-open')}${ic('close', 'ic i-close')}</button>
  </div>
 </div>
</header>`;
};

const footer = () => `
<footer class="ftr">
 <div class="wrap">
  <div class="ftr-top">
   <div class="ftr-brand">
    <a href="index.html" class="logo"><img src="assets/ravend-mascot.png" alt="" width="30" height="30"><span>RAVEND</span></a>
    <p>${BRAND.tagline}. Membantu pelaku usaha mengurus izin dan legalitas, dari NIB sampai perizinan proyek.</p>
   </div>
   <div><p class="label">Layanan</p><ul>${PAGES.map(p => `<li><a href="${p.file}">${p.nav}</a></li>`).join('')}</ul></div>
   <div><p class="label">Informasi</p><ul><li><a href="layanan.html">Layanan &amp; harga ${BRAND.priceYear}</a></li><li><a href="bentuk-usaha.html">Pilih bentuk usaha</a></li><li><a href="faq.html">FAQ</a></li><li><a href="kontak.html">Kontak</a></li><li><a href="privasi.html">Privasi</a></li></ul></div>
   <div><p class="label">Kontak resmi</p><ul>
    ${BRAND.wa.map(w => `<li><a href="https://wa.me/${w.num}" rel="noopener">${ic('wa')}${w.label}</a></li>`).join('')}
    <li><a href="${BRAND.ig.url}" rel="noopener">${ic('ig')}${BRAND.ig.handle}</a></li>
    <li><a href="mailto:${BRAND.email}">${ic('mail')}${BRAND.email}</a></li></ul></div>
  </div>
  <div class="ftr-bot"><span>© ${BRAND.priceYear} RAVEND</span><span>Akta pendirian dan perubahan dibuat bersama notaris partner.</span></div>
 </div>
</footer>
<script>${INLINE}</script>
</body>
</html>
`;

const render = (file, meta, body) => {
  ALL_FILES.push(file);
  writeFileSync(join(OUT, file), head({file, ...meta}) + `\n<body${meta.bodyClass ? ` class="${meta.bodyClass}"` : ''}>` + header(file) + `\n<main id="isi">` + body + `\n</main>` + footer());
};

/* ---------- reusable sections ---------- */
const contactBlock = (title, text) => `
<section class="sec close" id="mulai">
 <div class="wrap close-in">
  <div>
   ${label('Mulai dari konsultasi')}
   <h2>${title}</h2>
   <p class="muted">${text}</p>
  </div>
  <div class="chans">
   ${BRAND.wa.map((w, i) => `<a class="chan" href="${wa('Halo RAVEND,\nsaya mau konsultasi.', w.num)}" rel="noopener">${ic('wa')}<span><small>WhatsApp ${i + 1}</small><b class="num">${w.label}</b></span>${ic('arrow')}</a>`).join('')}
   <a class="chan" href="${BRAND.ig.url}" rel="noopener">${ic('ig')}<span><small>Instagram</small><b>${BRAND.ig.handle}</b></span>${ic('arrow')}</a>
   <a class="chan" href="mailto:${BRAND.email}">${ic('mail')}<span><small>Email</small><b>${BRAND.email}</b></span>${ic('arrow')}</a>
  </div>
 </div>
</section>`;

const related = cur => `
<section class="sec tight">
 <div class="wrap">
  ${label('Layanan lainnya')}
  <nav class="rel" aria-label="Layanan lainnya">${PAGES.filter(p => p.file !== cur).map(p => `<a href="${p.file}"><span>${p.nav}</span><small class="num">${p.from ? `mulai ${p.from}` : 'sesuai kebutuhan'}</small>${ic('arrow')}</a>`).join('')}</nav>
 </div>
</section>`;

const umkTable = () => `
<div class="tbl" role="region" aria-label="Kriteria skala usaha" tabindex="0">
 <table class="stack">
  <thead><tr><th scope="col">Skala usaha</th><th scope="col">Modal usaha</th><th scope="col">Hasil penjualan per tahun</th></tr></thead>
  <tbody>${UMK.rows.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td data-l="Modal usaha">${b}</td><td data-l="Penjualan per tahun">${c}</td></tr>`).join('')}</tbody>
 </table>
</div>
<p class="src">${UMK.src}</p>`;

const compareTable = (me = '') => `
<div class="tbl" role="region" aria-label="Perbandingan bentuk usaha" tabindex="0">
 <table class="stack cmp">
  <thead><tr><th scope="col">Aspek</th>${FORMS.map(f => `<th scope="col"${f.file === me ? ' class="me"' : ''}>${f.file === me ? f.n : `<a href="${f.file}">${f.n}</a>`}</th>`).join('')}</tr></thead>
  <tbody>${COMPARE.map(([a, ...v]) => `<tr><th scope="row">${a}</th>${v.map((x, i) => `<td data-l="${FORMS[i].n}"${FORMS[i].file === me ? ' class="me"' : ''}>${x}</td>`).join('')}</tr>`).join('')}
   <tr><th scope="row">Harga RAVEND</th>${FORMS.map(f => `<td data-l="${f.n}"${f.file === me ? ' class="me"' : ''}>mulai <b class="num">${f.from}</b></td>`).join('')}</tr>
  </tbody>
 </table>
</div>
<p class="src">${COMPARE_AFTER}</p>`;

/* ---------- service page template ---------- */
const orderMsg = (file, s) => waMsg([`saya mau pesan ${s.n}.`, `(dari halaman ${page(file).nav} di website)`]);
const orderCard = (file, {incl, primary}) => {
  const list = S.filter(s => s.page === file);
  const first = list.find(s => s.id === primary) || list[0];
  const note = (cat(first.c) || {}).note;
  return `
 <aside class="order" aria-label="Harga dan pemesanan" data-order data-file="${page(file).nav}">
  <div class="order-in">
   ${label(list.length > 1 ? 'Pilih layanan' : 'Harga jasa ' + BRAND.priceYear)}
   ${list.length > 1 ? `<label class="sr" for="v-${first.c}">Layanan</label><select class="sel js-only" id="v-${first.c}" data-variant>${list.map(s => `<option value="${s.id}"${s === first ? ' selected' : ''}>${s.n}</option>`).join('')}</select>` : ''}
   <p class="order-name${list.length > 1 ? ' no-js-only' : ''}">${first.n}</p>
   <p class="order-price" data-price>${priceLine(first)}</p>
   ${incl ? ticks(incl) : ''}
   ${note ? `<p class="order-note">${ic('info')}<span>${note}</span></p>` : ''}
   ${btnWA(orderMsg(file, first), 'Pesan via WhatsApp', 'btn btn-w btn-block" data-order-wa="')}
   ${list.length > 1 ? `<details class="order-all"><summary>Semua harga di halaman ini</summary><ul>${list.map(s => `<li><a href="${orderMsg(file, s)}" rel="noopener"><span>${s.n}</span><span class="num">${s.p ? (s.f ? 'mulai ' : '') + s.p : 'sesuai kebutuhan'}</span></a></li>`).join('')}</ul></details>` : ''}
  </div>
 </aside>
 <div class="mbar" data-mbar><div><small data-mbar-from>${first.p ? (first.f ? 'mulai dari' : 'harga') : 'harga'}</small><b class="num" data-mbar-price>${first.p ? first.p : 'Sesuai kebutuhan'}</b></div>${btnWA(orderMsg(file, first), 'Pesan', 'btn btn-w" data-order-wa="')}</div>`;
};

const sec = (id, nav, html) => ({id, nav, html});
const priceRows = list => `<div class="prows">${list.map(s => `<div class="prow"><div><b>${s.n}</b><span>${s.d}</span></div><div class="prow-p">${priceLine(s)}</div></div>`).join('')}</div>`;
const processSec = () => sec('proses', 'Proses', `<h2>Proses pemesanan</h2>${steps(STEPS, 'steps-v')}`);

const svcPage = (file, o) => {
  const p = page(file);
  const navLinks = o.sections.filter(s => s.nav).map(s => `<a href="#${s.id}">${s.nav}</a>`).concat(o.faq ? ['<a href="#faq">FAQ</a>'] : []).join('');
  render(file, {title: o.title, desc: o.desc, crumbsLd: [['Beranda', 'index.html'], ['Layanan', 'layanan.html'], [p.nav, file]], faqLd: o.faq, bodyClass: `svc h-${HUE[file]}`}, `
<section class="phero">
 <div class="wrap">
  ${crumbs([['Beranda', 'index.html'], ['Layanan', 'layanan.html'], [p.nav, file]])}
  ${label(o.kicker)}
  <h1>${o.h1}</h1>
  <p class="lead">${o.lead}</p>
  <dl class="facts">${o.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 </div>
 ${spot(file, 'spot-hero')}
</section>
<div class="wrap svc-grid">
 ${orderCard(file, o)}
 <div class="svc-main">
  <nav class="subnav" aria-label="Isi halaman">${navLinks}</nav>
  ${o.sections.map(s => `<section class="block" id="${s.id}">${s.html}</section>`).join('\n  ')}
  ${o.faq ? `<section class="block" id="faq"><h2>Pertanyaan tentang ${p.nav}</h2>${faq(o.faq)}</section>` : ''}
 </div>
</div>
${related(file)}
`);
};

/* =========================== PAGES =========================== */

/* ---------- Beranda ---------- */
const POPULAR = ['nib', 'paket-nib-npwp', 'pt-perorangan', 'cv', 'pt', 'spp-irt'];
const HOME_FAQ = [
  ['Berapa biaya jasa RAVEND?', 'Harga mulai Rp250.000. NIB mulai Rp300.000, Paket NIB + NPWP Rp500.000, PT Perorangan mulai Rp1,4 juta, CV mulai Rp2,5 juta, dan PT mulai Rp4,5 juta. Daftar lengkapnya ada di <a href="layanan.html#daftar">Layanan &amp; harga</a>.'],
  ['Apakah konsultasinya gratis?', 'Ya. Anda bisa bertanya lewat WhatsApp atau DM Instagram tanpa biaya, sebelum memutuskan memesan.'],
  ['Apakah harganya sudah termasuk biaya pihak ketiga?', 'Untuk pendirian usaha, akta dibuat bersama notaris partner dan biaya pihak ketiga dikonfirmasi terlebih dahulu. Untuk perizinan proyek, retribusi dan biaya tenaga ahli dihitung terpisah.'],
  ['Pilih CV, PT Perorangan, atau PT?', 'Jawab tiga pertanyaan singkat di halaman <a href="bentuk-usaha.html">Pilih bentuk usaha</a>, lalu lihat perbandingannya.'],
  ['Apakah NIB punya masa berlaku?', 'Tidak. NIB berlaku selama usaha Anda berjalan, tetapi datanya perlu diperbarui lewat OSS jika berubah.'],
];
render('index.html', {title: 'RAVEND · Jasa legal & administrasi bisnis', desc: 'RAVEND mengurus NIB, NPWP, pendirian PT dan CV, sertifikasi produk, perubahan perusahaan, dan perizinan proyek. Harga tertulis, konsultasi gratis via WhatsApp.', faqLd: HOME_FAQ, bodyClass: 'home'}, `
<section class="hero">
 <div class="wrap hero-grid">
  <div class="hero-copy">
   <p class="note-pill">${ic('check')}Harga jasa ${BRAND.priceYear} tertulis untuk ${S.filter(x => x.p).length} layanan</p>
   <h1>Legalitas usaha Anda, <mark>kami urus</mark> sampai selesai.</h1>
   <p class="lead">NIB, NPWP, pendirian PT dan CV, sertifikasi produk, perubahan perusahaan, sampai perizinan proyek. Harga tertulis, konsultasinya gratis.</p>
   <div class="acts">
    <a class="btn btn-w btn-lg" href="layanan.html#daftar"><span>Lihat layanan &amp; harga</span>${ic('arrow')}</a>
    <a class="btn btn-o btn-lg" href="bentuk-usaha.html">Bantu pilih bentuk usaha</a>
   </div>
  </div>
  <div class="desk">
   <div class="desk-art">${heroScene()}</div>
   ${[['paket-nib-npwp', 'blue', 'Paket'], ['pt-perorangan', 'red', 'Pendirian']].map(([id, h, tab], i) => { const x = svc(id); return `<a class="doc h-${h} doc-${i + 1}" href="${x.page}"><span class="doc-tab">${tab}</span><b>${x.n}</b><span class="doc-p"><small>${x.f ? 'mulai ' : ''}</small>${x.p}${x.u ? `<small> ${x.u}</small>` : ''}</span></a>`; }).join('')}
  </div>
 </div>
</section>

<section class="sec alt" id="layanan">
 <div class="wrap">
  <div class="sec-c">
   <p class="eyebrow">Layanan</p>
   ${intro('Di tahap mana usaha Anda sekarang?', '', 'h2')}
  </div>
  <div class="paths">
   ${[['mulai', '<em>Memulai</em> usaha', 'Daftarkan usaha, lalu pilih badan usaha yang sesuai.', `<a class="btn btn-o" href="bentuk-usaha.html">Bantu pilih CV, PT Perorangan, atau PT</a>`], ['jalan', '<em>Mengurus</em> produk, perusahaan, dan proyek', 'Untuk usaha yang sudah berjalan atau sedang membangun.', `<a class="btn btn-o" href="layanan.html">Semua layanan &amp; harga</a>`]].map(([g, h, p, cta]) => `
   <article class="path ${g === 'mulai' ? 'h-amber' : 'h-green'}">
    <h3>${h}</h3>
    <p>${p}</p>
    <ul>${PAGES.filter(x => x.group === g).map(x => `<li><a class="h-${HUE[x.file]}" href="${x.file}"><span class="pi">${spot(x.file)}</span><span><b>${x.nav}</b><small>${x.line}</small></span><span class="pp num">${x.from ? `mulai ${x.from}${x.unit ? ' ' + x.unit : ''}` : 'sesuai kebutuhan'}</span>${ic('arrow', 'ic go')}</a></li>`).join('')}</ul>
    ${cta}
   </article>`).join('')}
  </div>
 </div>
</section>

<section class="sec nota-sec">
 <div class="wrap split">
  <div>
   <p class="eyebrow">Harga jasa ${BRAND.priceYear}</p>
   ${intro('Harga ditulis lengkap,', 'termasuk apa yang belum termasuk.')}
   <p class="muted">Setiap layanan punya harga jasa yang tercantum di situs ini. Untuk pendirian usaha, akta dibuat bersama notaris partner dan biaya pihak ketiga dikonfirmasi terlebih dahulu. Untuk perizinan proyek, retribusi dan biaya tenaga ahli dihitung terpisah.</p>
   <a class="btn btn-w" href="layanan.html#daftar">Buka daftar lengkap</a>
  </div>
  <div class="nota-wrap"><div class="nota-note" aria-hidden="true"><span class="hand">harganya tertulis</span>${doodleArrow()}</div>
  <div class="nota">
   <div class="ptable">
    <div class="nota-head"><img src="assets/ravend-mascot.png" alt="" width="40" height="40"><span><b>Nota harga jasa</b><small>RAVEND · ${BRAND.priceYear}</small></span></div>
    ${POPULAR.map(svc).map(s => `<a class="pt-row h-${CAT_HUE[s.c]}" href="${s.page}"><span><b>${s.n}</b><small>${cat(s.c).t}</small></span><span class="pt-p">${priceLine(s)}</span></a>`).join('')}
    <p class="nota-foot">Harga jasa. Biaya pihak ketiga dikonfirmasi terlebih dahulu.</p>
   </div>
  </div></div>
 </div>
</section>

<section class="sec lilac">
 <div class="wrap">
  <div class="sec-c">
   <p class="eyebrow">Proses</p>
   ${intro('Empat langkah,', 'dimulai dari percakapan.')}
  </div>
  <ol class="steps steps-h">${STEPS.map(([h, t], i) => `<li class="h-${['blue', 'red', 'amber', 'green'][i]}">${stepArt(i, 'step-art')}<span class="n">0${i + 1}</span><h3>${h}</h3><p>${t}</p></li>`).join('')}</ol>
 </div>
</section>

<section class="sec">
 <div class="wrap">
  <div class="sec-c">
   <p class="eyebrow">Pembagian tugas</p>
   ${intro('Siapa mengerjakan apa,', 'supaya jelas sejak awal.')}
  </div>
  <div class="roles">
   <div class="h-amber">${stepArt(0, 'role-art')}<p class="label">Anda</p><h3>Menceritakan kebutuhan</h3><p>Jenis usaha, rencana, dan izin yang dibutuhkan. Lalu mengirim dokumen sesuai daftar yang kami berikan.</p></div>
   <div class="h-blue">${raven('role-art')}<p class="label">RAVEND</p><h3>Mengurus pengajuannya</h3><p>Mengecek izin dan dokumen yang diperlukan, lalu mengurus pengajuannya ke instansi terkait sampai dokumen selesai.</p></div>
   <div class="h-green">${stepArt(3, 'role-art')}<p class="label">Notaris partner</p><h3>Membuat akta</h3><p>Untuk pendirian PT Perorangan, CV, dan PT, serta perubahan yang perlu akta, akta dibuat bersama notaris partner.</p></div>
  </div>
 </div>
</section>

<section class="sec">
 <div class="wrap">
  <div class="band">
   <div>
    <p class="eyebrow">Pendirian usaha</p>
    ${intro('CV, PT Perorangan, atau PT?')}
    <p class="muted">Ketiganya sah untuk menjalankan usaha, tetapi berbeda di jumlah pendiri, status hukum, tanggung jawab, dan pajak. Jawab tiga pertanyaan, lalu bandingkan.</p>
    <a class="btn btn-w" href="bentuk-usaha.html"><span>Bantu saya memilih</span>${ic('arrow')}</a>
   </div>
   <div class="mini-cmp">${FORMS.map((f, i) => `<a href="${f.file}"><b>${f.n}</b><span>${COMPARE[0][i + 1]}</span><span class="num">mulai ${f.from}</span>${ic('arrow')}</a>`).join('')}</div>
  </div>
 </div>
</section>

<section class="sec sec-faq">
 <div class="wrap faq-wrap">
  <div>${intro('Tanya jawab')}<a class="link" href="faq.html">Semua pertanyaan ${ic('arrow')}</a></div>
  ${faq(HOME_FAQ)}
 </div>
</section>
`);

/* ---------- Layanan & harga ---------- */
render('layanan.html', {title: `Layanan & Harga ${BRAND.priceYear} · RAVEND`, desc: `Daftar ${S.length} layanan dan harga jasa RAVEND ${BRAND.priceYear}: NIB, NPWP, CV, PT Perorangan, PT, sertifikasi produk, perubahan perusahaan, perizinan proyek.`, crumbsLd: [['Beranda', 'index.html'], ['Layanan', 'layanan.html']]}, `
<section class="phero">
 <div class="wrap">
  ${crumbs([['Beranda', 'index.html'], ['Layanan & harga', 'layanan.html']])}
  ${label('Harga jasa ' + BRAND.priceYear)}
  <h1>Layanan dan daftar harga</h1>
  <p class="lead">${S.length} layanan dalam lima kelompok. Cari layanannya, centang yang Anda butuhkan, lalu kirim daftarnya ke WhatsApp. Halaman tiap kelompok menjelaskan isi dan persyaratannya.</p>
  <nav class="fam" aria-label="Halaman layanan">${PAGES.map(p => `<a class="h-${HUE[p.file]}" href="${p.file}">${spot(p.file)}${p.nav}</a>`).join('')}</nav>
 </div>
</section>
<div class="wrap pl-grid" id="daftar">
 <div class="pl" data-pl>
  <div class="pl-tools">
   <label class="search"><span class="sr">Cari layanan</span>${ic('search')}<input type="search" placeholder="Cari layanan, misalnya NIB atau halal" data-q autocomplete="off"></label>
   <div class="chips" role="group" aria-label="Kategori">
    <button type="button" class="chip on" data-cat="all" aria-pressed="true">Semua <span class="num">${S.length}</span></button>${CATS.map(c => `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="false">${c.t} <span class="num">${S.filter(s => s.c === c.id).length}</span></button>`).join('')}
   </div>
  </div>
  ${CATS.map(c => `
  <section class="pl-group h-${CAT_HUE[c.id]}" data-group="${c.id}" id="k-${c.id}" aria-labelledby="g-${c.id}">
   <header><h2 id="g-${c.id}">${c.t}</h2>${c.inc ? `<p>Semua paket termasuk: ${c.inc.join(', ')}.</p>` : ''}${c.note ? `<p class="pl-note">${ic('info')}<span>${c.note}</span></p>` : ''}</header>
   ${S.filter(s => s.c === c.id).map(s => `
   <div class="pl-row" data-svc="${s.id}" data-c="${s.c}" data-text="${esc((s.n + ' ' + s.d + ' ' + c.t).toLowerCase())}">
    <label class="pick js-only"><input type="checkbox" value="${s.id}" data-pick><span class="sr">Pilih ${s.n}</span><span class="box">${ic('check')}</span></label>
    <div class="pl-name"><b>${s.n}</b>${s.tag ? `<span class="tag">${s.tag}</span>` : ''}<span>${s.d}</span></div>
    <div class="pl-price">${priceLine(s)}</div>
    <div class="pl-acts">${s.u ? `<span class="qty" data-qty hidden><button type="button" aria-label="Kurangi jumlah produk ${s.n}" data-dec>${ic('minus')}</button><output class="num" data-q-val>1</output><button type="button" aria-label="Tambah jumlah produk ${s.n}" data-inc>${ic('plus')}</button></span>` : ''}<a class="mini" href="${s.page}">Detail</a><a class="mini wa" href="${waMsg([`saya mau pesan ${s.n}.`, '(dari daftar harga di website)'])}" rel="noopener" aria-label="Pesan ${s.n} via WhatsApp">${ic('wa')}</a></div>
   </div>`).join('')}
  </section>`).join('')}
  <p class="pl-empty" data-empty hidden>Tidak ada layanan yang cocok. <a href="${waMsg(['saya mencari layanan yang tidak ada di daftar: '])}" rel="noopener">Tanyakan lewat WhatsApp</a>.</p>
  <div class="how">
   <h2>Cara membaca harga</h2>
   <ul class="ticks">
    <li>${ic('check')}<span>Semua harga adalah <b>harga jasa RAVEND ${BRAND.priceYear}</b>.</span></li>
    <li>${ic('check')}<span><b>Mulai dari</b> berarti harga terendah untuk layanan itu.</span></li>
    <li>${ic('check')}<span>Sertifikat Halal, Izin Edar BPOM, dan SPP-IRT dihitung <b>per produk</b>.</span></li>
    <li>${ic('check')}<span>Pendirian usaha: ${cat('pendirian').note}</span></li>
    <li>${ic('check')}<span>Perizinan proyek: harga disusun sesuai kebutuhan proyek. ${cat('proyek').note}</span></li>
   </ul>
  </div>
 </div>
 <aside class="sum js-only" data-sum aria-label="Pesanan Anda">
  <div class="sum-in">
   <div class="sum-head"><p class="label">Pesanan Anda</p><button type="button" class="sum-toggle" data-sum-toggle aria-expanded="false"><span data-sum-count class="num">0</span> layanan ${ic('chev')}</button></div>
   <p class="sum-empty" data-sum-empty>Centang layanan di daftar untuk menyusun pesanan. Daftarnya akan dikirim ke WhatsApp RAVEND.</p>
   <div class="sum-body" data-sum-body>
    <ul class="sum-list" data-sum-list></ul>
    <p class="sum-hint" data-sum-hint hidden></p>
    <div class="sum-total" data-sum-total hidden><span>Estimasi mulai dari</span><b class="num" data-sum-amount></b><small data-sum-open hidden></small></div>
    <p class="sum-fine" data-sum-fine hidden>Estimasi dari harga terendah. Biaya pihak ketiga dan layanan dengan harga sesuai kebutuhan belum termasuk.</p>
    <label class="sr" for="sum-name">Nama (opsional)</label>
    <input class="inp" id="sum-name" type="text" placeholder="Nama Anda (opsional)" maxlength="60" autocomplete="name" data-sum-name>
   </div>
   <a class="btn btn-w btn-block is-off" href="${waMsg(['saya mau konsultasi.'])}" rel="noopener" data-sum-send aria-disabled="true">${ic('wa')}<span>Kirim daftar ke WhatsApp</span></a>
   <button type="button" class="sum-clear" data-sum-clear hidden>Kosongkan pilihan</button>
  </div>
 </aside>
</div>
`);

/* ---------- NIB & NPWP ---------- */
svcPage('nib-npwp.html', {
  title: 'Jasa NIB & NPWP · RAVEND', desc: 'Jasa pembuatan NIB dan NPWP pribadi maupun badan. NIB mulai Rp300.000, NPWP Badan Rp250.000, Paket NIB + NPWP Rp500.000.',
  kicker: 'NIB & NPWP', h1: 'Jasa pembuatan NIB dan NPWP', lead: 'NIB adalah identitas pelaku usaha yang terbit lewat OSS. RAVEND membantu membuatkan NIB dan NPWP, untuk orang pribadi maupun badan usaha.',
  facts: [['NIB', 'mulai <span class="num">Rp300.000</span>'], ['NPWP Badan', '<span class="num">Rp250.000</span>'], ['Paket NIB + NPWP', '<span class="num">Rp500.000</span>'], ['Masa berlaku NIB', 'selama usaha berjalan']],
  primary: 'paket-nib-npwp', incl: ['NIB lewat OSS', 'NPWP pribadi atau badan', 'Bisa dipesan terpisah atau sebagai paket'],
  sections: [
    sec('ringkasan', 'Ringkasan', `<h2>Apa itu NIB?</h2>
     <div class="prose"><p><b>NIB (Nomor Induk Berusaha)</b> adalah identitas pelaku usaha yang terbit lewat sistem OSS. Untuk mendaftar sebagai perorangan, Anda memakai NIK di e-KTP, email dan nomor HP aktif, data usaha, serta bidang usaha (KBLI) yang sesuai kegiatan Anda.</p>
     <p>NIB <b>berlaku selama usaha Anda berjalan</b>, tanpa masa kedaluwarsa. Namun jika data usaha berubah, misalnya alamat, nama, atau bidang usaha, datanya perlu diperbarui lewat OSS. KBLI baru mengikuti tingkat risikonya sendiri.</p>
     <p>Jika Anda ingin <b>mengimpor atas nama usaha sendiri</b>, NIB juga berfungsi sebagai Angka Pengenal Importir (API): API-U untuk barang yang diperdagangkan, atau API-P untuk bahan produksi sendiri.</p></div>`),
    sec('harga', 'Harga', `<h2>Harga NIB &amp; NPWP</h2>${priceRows(S.filter(s => s.c === 'basic'))}<p class="src">Harga jasa RAVEND ${BRAND.priceYear}.</p>`),
    sec('risiko', 'Tingkat risiko', `<h2>Kenapa ada NIB yang langsung terbit dan ada yang menunggu?</h2><p class="muted">Perizinan di OSS berbasis risiko. Tingkat risikonya mengikuti KBLI kegiatan usaha Anda.</p>
     <ol class="ladder">${RISK.map(([l, h, p], i) => `<li class="lv${i + 1}"><span class="label">${l}</span><b>${h}</b><span>${p}</span></li>`).join('')}</ol><p class="src">${RISK_SRC}</p>`),
    sec('skala', null, `<h2>Usaha Anda termasuk mikro, kecil, atau menengah?</h2><p class="muted">Skala usaha menentukan beberapa pilihan, misalnya PT Perorangan dan SPP-IRT yang khusus untuk usaha mikro dan kecil.</p>${umkTable()}`),
    sec('setelah', null, `<h2>Setelah punya NPWP, ini yang perlu diingat</h2>
     <div class="cols2">
      <div><h3>Tetap lapor SPT Tahunan, walau pajaknya nihil</h3><p>Pemilik NPWP aktif wajib melapor SPT Tahunan meski pajak terutangnya Rp0. Batas normalnya 31 Maret untuk orang pribadi dan 30 April untuk badan. Denda telat lapor Rp100.000 untuk orang pribadi dan Rp1.000.000 untuk badan (UU KUP Pasal 7). Pelaporan dilakukan lewat Coretax.</p></div>
      <div><h3>PPh final 0,5% untuk UMKM</h3><p>Sejak PP 20/2026, tarif PPh final 0,5% berlaku tanpa batas waktu untuk orang pribadi, PT Perorangan, dan koperasi, dengan batas omzet Rp4,8 miliar per tahun. Untuk orang pribadi, omzet Rp500 juta pertama dalam setahun tidak dikenai pajak; tarif 0,5% berlaku untuk sisanya.</p></div>
     </div><p class="src">Informasi umum, bukan saran pajak. RAVEND membantu pembuatan NPWP dan NIB.</p>`),
    sec('syarat', 'Persyaratan', `<h2>Data yang perlu disiapkan</h2><p class="muted">Untuk NIB perorangan.</p><dl class="reqs">${DOCS_NIB.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`),
    processSec(),
  ],
  faq: [
    ['Apakah NIB punya masa berlaku?', 'Tidak. NIB berlaku selama usaha Anda berjalan. Yang perlu dijaga adalah datanya: jika alamat, nama, atau bidang usaha berubah, perbarui lewat OSS.'],
    ['Kenapa NIB teman saya langsung terbit, punya saya belum?', 'Karena perizinan di OSS berbasis risiko. Usaha risiko rendah cukup NIB, sedangkan risiko yang lebih tinggi perlu sertifikat standar atau izin tambahan.'],
    ['Saya mau impor barang atas nama usaha sendiri. Perlu apa?', 'NIB. NIB berfungsi sebagai Angka Pengenal Importir: API-U untuk barang yang diperdagangkan, atau API-P untuk bahan produksi sendiri.'],
    ['Pajak saya Rp0. Apakah tetap harus lapor SPT?', 'Ya. Pemilik NPWP aktif tetap wajib melapor SPT Tahunan walaupun pajak terutangnya nihil.'],
    ['Berapa biaya pembuatan NIB dan NPWP?', 'NIB mulai Rp300.000, NPWP Pribadi Rp300.000, NPWP Badan Rp250.000, dan Paket NIB + NPWP Rp500.000.'],
  ],
});

/* ---------- Pendirian (PT Perorangan, CV, PT) ---------- */
const pendSections = (file, o) => [
  sec('ringkasan', 'Ringkasan', `<h2>${o.whatTitle}</h2><div class="prose">${o.what}</div>`),
  ...(o.extra || []),
  sec('isi', 'Yang Anda terima', `<h2>Yang Anda terima dalam satu paket</h2><ol class="deliv">${DELIVER_PENDIRIAN.map(([h, p], i) => `<li><span class="num">${i + 1}</span><div><b>${h}</b><span>${p}</span></div></li>`).join('')}</ol><p class="src">Isi paket pendirian sesuai daftar harga RAVEND ${BRAND.priceYear}. ${cat('pendirian').note}</p>`),
  sec('syarat', 'Persyaratan', `<h2>Dokumen yang perlu disiapkan</h2><div class="cols2"><div><p class="label">Data para pendiri</p>${ticks(DOCS_PENDIRIAN.pendiri)}</div><div><p class="label">Data usaha</p>${ticks(DOCS_PENDIRIAN.usaha)}</div></div><p class="src">${DOCS_PENDIRIAN.note}</p>`),
  sec('banding', 'Perbandingan', `<h2>Dibandingkan bentuk usaha lain</h2>${compareTable(file)}<a class="link" href="bentuk-usaha.html">Bantu saya memilih dengan tiga pertanyaan ${ic('arrow')}</a>`),
  processSec(),
];
const pendPage = (file, o) => svcPage(file, {...o, kicker: 'Pendirian usaha', primary: S.find(s => s.page === file).id, incl: cat('pendirian').inc.concat('Akta bersama notaris partner'), sections: pendSections(file, o)});

pendPage('pt-perorangan.html', {
  title: 'Jasa Pendirian PT Perorangan · RAVEND', desc: 'Jasa pendirian PT Perorangan untuk usaha mikro dan kecil, mulai Rp1,4 juta. Termasuk cek nama, akta bersama notaris partner, NPWP badan, dan NIB.',
  h1: 'Jasa pendirian PT Perorangan', lead: 'PT yang bisa Anda dirikan sendiri, khusus untuk usaha mikro dan kecil. RAVEND mengurusnya dari cek nama sampai NPWP badan dan NIB.',
  facts: [['Harga', 'mulai <span class="num">Rp1,4 juta</span>'], ['Pendiri', 'satu orang WNI'], ['Untuk', 'usaha mikro dan kecil'], ['Akta', 'bersama notaris partner']],
  whatTitle: 'Apa itu PT Perorangan?',
  what: `<p><b>PT Perorangan</b> adalah perseroan yang didirikan oleh <b>satu orang WNI</b> berusia minimal 17 tahun dan cakap hukum, untuk usaha yang memenuhi kriteria <b>mikro dan kecil</b> (PP 8/2021).</p>
  <p>Jika nanti pemegang sahamnya lebih dari satu, atau usahanya tidak lagi memenuhi kriteria mikro dan kecil, PT Perorangan <b>wajib diubah menjadi PT biasa</b> (persekutuan modal). Perubahannya dilakukan lewat akta notaris dan sistem AHU.</p>
  <p class="callout">${ic('info')}<span><b>Soal pajak:</b> sejak PP 20/2026, PT Perorangan termasuk yang bisa memakai PPh final UMKM 0,5% tanpa batas waktu, dengan batas omzet Rp4,8 miliar per tahun. Informasi umum, bukan saran pajak.</span></p>`,
  extra: [sec('skala', 'Syarat skala', `<h2>Apakah usaha Anda termasuk mikro atau kecil?</h2><p class="muted">PT Perorangan khusus untuk usaha dengan skala mikro dan kecil.</p>${umkTable()}`)],
  faq: [
    ['Siapa yang bisa mendirikan PT Perorangan?', 'Satu orang WNI berusia minimal 17 tahun dan cakap hukum, untuk usaha yang memenuhi kriteria mikro dan kecil.'],
    ['Bagaimana jika nanti ada investor yang masuk?', 'Begitu pemegang sahamnya lebih dari satu, PT Perorangan wajib diubah menjadi PT biasa lewat akta notaris dan sistem AHU. Lihat juga <a href="pendirian-pt.html">pendirian PT</a>.'],
    ['Apakah PT Perorangan bisa memakai PPh final 0,5%?', 'Bisa. Sejak PP 20/2026, PT Perorangan termasuk yang bisa memakai tarif 0,5% tanpa batas waktu, dengan batas omzet Rp4,8 miliar per tahun.'],
    ['Berapa biaya pendirian PT Perorangan di RAVEND?', 'Mulai Rp1,4 juta, sudah termasuk cek nama + akta, pengesahan Kementerian Hukum, serta NPWP badan dan NIB.'],
    FAQ_BIAYA_PIHAK3,
  ],
});

pendPage('pendirian-cv.html', {
  title: 'Jasa Pendirian CV · RAVEND', desc: 'Jasa pendirian CV mulai Rp2,5 juta: cek nama, akta bersama notaris partner, pengesahan Kementerian Hukum, NPWP badan, dan NIB.',
  h1: 'Jasa pendirian CV', lead: 'CV (persekutuan komanditer) didirikan bersama partner. RAVEND membantu dari cek nama sampai NPWP badan dan NIB, dengan akta bersama notaris partner.',
  facts: [['Harga', 'mulai <span class="num">Rp2,5 juta</span>'], ['Pendiri', 'dua orang atau lebih'], ['Status', 'bukan badan hukum'], ['Akta', 'bersama notaris partner']],
  whatTitle: 'Apa itu CV?',
  what: `<p><b>CV (Commanditaire Vennootschap)</b> atau persekutuan komanditer adalah bentuk usaha yang didirikan bersama partner, dengan dua peran: <b>sekutu aktif</b> (komplementer) yang menjalankan usaha, dan <b>sekutu pasif</b> (komanditer) yang menyertakan modal.</p>
  <p>CV <b>bukan badan hukum</b>. Sekutu aktif menanggung kewajiban CV sampai ke harta pribadi, sedangkan sekutu pasif hanya sebatas modal yang disetorkannya, selama ia tidak ikut mengelola usaha.</p>
  <p class="callout">${ic('info')}<span><b>Soal pajak:</b> sejak PP 20/2026, CV tidak lagi termasuk pengguna tarif PPh final UMKM 0,5%. CV yang terdaftar sebelumnya masih bisa memakainya sampai sisa masanya menurut PP 55/2022 habis (paling lama 4 tahun pajak), lalu berlaku tarif umum. Informasi umum, bukan saran pajak.</span></p>`,
  faq: [
    ['Apakah CV termasuk badan hukum?', 'Tidak. Karena itu sekutu aktif menanggung kewajiban CV sampai ke harta pribadi. Jika Anda ingin tanggung jawab yang terbatas, pertimbangkan <a href="pendirian-pt.html">PT</a> atau <a href="pt-perorangan.html">PT Perorangan</a>.'],
    ['Berapa orang yang dibutuhkan untuk mendirikan CV?', 'Dua orang atau lebih: minimal satu sekutu aktif dan satu sekutu pasif.'],
    ['Apakah CV baru bisa memakai PPh final 0,5%?', 'Tidak. Sejak PP 20/2026, tarif itu khusus untuk orang pribadi, PT Perorangan, dan koperasi.'],
    ['Berapa biaya pendirian CV di RAVEND?', 'Mulai Rp2,5 juta, sudah termasuk cek nama + akta, pengesahan Kementerian Hukum, serta NPWP badan dan NIB.'],
    FAQ_BIAYA_PIHAK3,
  ],
});

pendPage('pendirian-pt.html', {
  title: 'Jasa Pendirian PT · RAVEND', desc: 'Jasa pendirian PT mulai Rp4,5 juta: cek nama, akta bersama notaris partner, pengesahan Kementerian Hukum, NPWP badan, dan NIB.',
  h1: 'Jasa pendirian PT', lead: 'Perseroan terbatas berbadan hukum, cocok untuk bisnis yang ingin tumbuh bersama investor. RAVEND mengurusnya bersama notaris partner, dari cek nama sampai NPWP badan dan NIB.',
  facts: [['Harga', 'mulai <span class="num">Rp4,5 juta</span>'], ['Pendiri', 'minimal dua orang'], ['Modal disetor', 'minimal 25% modal dasar'], ['Akta', 'bersama notaris partner']],
  whatTitle: 'Apa itu PT?',
  what: `<p><b>PT (Perseroan Terbatas)</b> adalah badan hukum yang didirikan oleh <b>minimal dua orang</b> dengan akta notaris, lalu disahkan lewat sistem AHU. Investor masuk lewat saham, dan tanggung jawab pemegang saham <b>terbatas sebesar sahamnya</b>.</p>
  <p><b>Modal PT tidak harus Rp50 juta.</b> Sejak UU Cipta Kerja, modal dasar ditentukan oleh para pendiri. Minimal 25% dari modal dasar harus disetor, dengan bukti setor. Jika investornya dari luar negeri (PMA), bentuk usahanya wajib PT.</p>
  <p class="callout">${ic('info')}<span><b>Soal pajak:</b> sejak PP 20/2026, PT biasa tidak lagi termasuk pengguna tarif PPh final UMKM 0,5%. PT yang terdaftar sebelumnya masih bisa memakainya sampai sisa masanya menurut PP 55/2022 habis (paling lama 3 tahun pajak). Informasi umum, bukan saran pajak.</span></p>`,
  faq: [
    ['Apakah modal PT harus Rp50 juta?', 'Tidak lagi. Modal dasar ditentukan oleh para pendiri, dan minimal 25% dari modal dasar harus disetor.'],
    ['Berapa orang yang dibutuhkan untuk mendirikan PT?', 'Minimal dua orang pendiri. Jika Anda mendirikan usaha sendiri dan usahanya termasuk mikro atau kecil, ada pilihan <a href="pt-perorangan.html">PT Perorangan</a>.'],
    ['Investor saya dari luar negeri. Bentuk usahanya apa?', 'Penanaman modal asing wajib berbentuk PT menurut hukum Indonesia.'],
    ['Setelah berdiri, apa lagi yang perlu diurus?', 'Misalnya RUPS tahunan, perubahan data, atau perubahan KBLI. Lihat <a href="perubahan-perusahaan.html">perubahan perusahaan</a>.'],
    ['Berapa biaya pendirian PT di RAVEND?', 'Mulai Rp4,5 juta, sudah termasuk cek nama + akta, pengesahan Kementerian Hukum, serta NPWP badan dan NIB.'],
    FAQ_BIAYA_PIHAK3,
  ],
});

/* ---------- Sertifikasi produk ---------- */
svcPage('sertifikasi-produk.html', {
  title: 'Jasa Sertifikat Halal, BPOM & SPP-IRT · RAVEND', desc: 'Pendampingan sertifikat halal, izin edar BPOM, dan SPP-IRT. Harga per produk: SPP-IRT mulai Rp350.000, Halal dan BPOM mulai Rp500.000.',
  kicker: 'Sertifikasi produk', h1: 'Sertifikat Halal, izin edar BPOM, dan SPP-IRT', lead: 'Pendampingan pengurusan sertifikasi untuk produk Anda, dihitung per produk. Langkah pertamanya biasanya sama: punya NIB dulu.',
  facts: [['SPP-IRT', 'mulai <span class="num">Rp350.000</span> per produk'], ['Sertifikat Halal', 'mulai <span class="num">Rp500.000</span> per produk'], ['Izin Edar BPOM', 'mulai <span class="num">Rp500.000</span> per produk'], ['Syarat pertama', 'NIB']],
  primary: 'spp-irt', incl: ['Dihitung per produk', 'Pendampingan pengurusan', 'Bisa dipesan beberapa sekaligus'],
  sections: [
    sec('urutan', 'Urutan', `<h2>Urutan untuk produk pangan rumahan</h2><p class="muted">NIB dulu, baru izin produk dan sertifikat halal.</p>
     <ol class="flow">
      <li><b>NIB</b><span>Identitas usaha lewat OSS, salah satu syarat pertama untuk SPP-IRT dan sertifikat halal. <a href="nib-npwp.html">Buat NIB</a></span></li>
      <li><b>SPP-IRT atau izin edar BPOM</b><span>SPP-IRT untuk pangan olahan rumahan. Produk berisiko tinggi seperti susu, daging olahan, dan makanan kaleng memerlukan izin edar BPOM (MD).</span></li>
      <li><b>Sertifikat Halal</b><span>Didaftarkan lewat SIHALAL. Wajib untuk produk makanan dan minuman usaha mikro dan kecil sejak 18 Oktober 2026.</span></li>
     </ol>`),
    sec('jenis', 'Jenis sertifikat', `<h2>Tiga jenis sertifikasi</h2>
     <dl class="defs">
      <div><dt>SPP-IRT</dt><dd>Sertifikat untuk pangan olahan dari industri rumah tangga. Diajukan lewat OSS (PB UMKU) setelah punya NIB, berlaku 5 tahun dan bisa diperpanjang (PerBPOM 4/2024).</dd></div>
      <div><dt>Izin edar BPOM</dt><dd>Untuk produk yang tidak bisa memakai SPP-IRT, misalnya produk pangan berisiko tinggi seperti susu, daging olahan, dan makanan kaleng.</dd></div>
      <div><dt>Sertifikat Halal</dt><dd>Wajib untuk produk makanan dan minuman UMK sejak 18 Oktober 2026 (PP 42/2024). Produk UMK dengan bahan yang sudah pasti halal dan proses sederhana bisa lewat jalur <i>self declare</i> dengan pendamping P3H.</dd></div>
     </dl>`),
    sec('harga', 'Harga', `<h2>Harga sertifikasi produk</h2>${priceRows(S.filter(s => s.c === 'produk'))}<p class="src">Harga jasa RAVEND ${BRAND.priceYear}, dihitung per produk. Punya beberapa produk? Susun jumlahnya di <a href="layanan.html#daftar">daftar harga</a>.</p>`),
    processSec(),
  ],
  faq: [
    ['Apakah produk makanan UMKM wajib bersertifikat halal?', 'Ya. Kewajiban sertifikat halal untuk produk makanan dan minuman usaha mikro dan kecil berlaku penuh sejak 18 Oktober 2026. Salah satu syarat pertamanya adalah NIB.'],
    ['Produk saya pakai SPP-IRT atau BPOM?', 'SPP-IRT untuk pangan olahan rumahan. Produk berisiko tinggi seperti susu, daging olahan, dan makanan kaleng memerlukan izin edar BPOM (MD). Ceritakan produk Anda, kami bantu cek.'],
    ['Berapa lama SPP-IRT berlaku?', '5 tahun, dan bisa diperpanjang.'],
    ['Harga sertifikasi dihitung per apa?', 'Per produk. Sertifikat Halal dan Izin Edar BPOM mulai Rp500.000 per produk, SPP-IRT mulai Rp350.000 per produk.'],
    ['Saya belum punya NIB. Bagaimana?', 'Buat NIB dulu, karena NIB termasuk syarat pertama SPP-IRT dan sertifikat halal. Lihat <a href="nib-npwp.html">layanan NIB</a>.'],
  ],
  closeTitle: 'Ceritakan produk Anda',
});

/* ---------- Perubahan perusahaan ---------- */
svcPage('perubahan-perusahaan.html', {
  title: 'Jasa Perubahan KBLI, Data Perusahaan & RUPS · RAVEND', desc: 'Jasa perubahan KBLI mulai Rp3,9 juta, perubahan data perusahaan mulai Rp2,5 juta, dan RUPS tahunan PT mulai Rp1,75 juta.',
  kicker: 'Perusahaan yang sudah berjalan', h1: 'Perubahan KBLI, data perusahaan, dan RUPS tahunan', lead: 'RAVEND membantu menyesuaikan KBLI, memperbarui data perusahaan, dan menyiapkan RUPS tahunan PT, bersama notaris partner bila perlu akta perubahan.',
  facts: [['RUPS Tahunan PT', 'mulai <span class="num">Rp1,75 juta</span>'], ['Perubahan data', 'mulai <span class="num">Rp2,5 juta</span>'], ['Perubahan KBLI', 'mulai <span class="num">Rp3,9 juta</span>'], ['KBLI terbaru', 'KBLI 2025']],
  primary: 'kbli', incl: ['Cek kebutuhan perubahan', 'Akta perubahan bersama notaris partner bila diperlukan'],
  sections: [
    sec('kbli2025', 'KBLI 2025', `<h2>KBLI 2020 sudah berganti ke KBLI 2025</h2>
     <div class="prose"><p>KBLI 2025 ditetapkan lewat Peraturan BPS 7/2025 dan menggantikan KBLI 2020. <b>Izin yang terbit sebelum KBLI 2025 tetap berlaku</b>, dan KBLI 2025 tidak mewajibkan izin baru.</p>
     <p>Sebagian besar kode pindah otomatis di sistem AHU dan OSS. Tetapi <b>tidak semua</b>: ada kode lama yang pecah menjadi beberapa kode baru, dan pelaku usaha harus memilih KBLI 2025 yang sesuai dengan kegiatannya.</p>
     <p>Jika maksud dan tujuan di akta perlu disesuaikan, perubahannya dilakukan lewat <b>akta perubahan di notaris</b> dan sistem AHU. Pengajuan perizinan proyek baru di OSS bisa tertahan sampai akta diperbarui. Akta perubahan yang diajukan sejak 15 Juni 2026 wajib memakai kode dan uraian KBLI 2025.</p></div>`),
    sec('layanan', 'Layanan', `<h2>Tiga jenis perubahan</h2>
     <dl class="defs">
      <div><dt>Perubahan KBLI</dt><dd>Menambah atau mengubah kode bidang usaha, termasuk penyesuaian ke KBLI 2025. Kami bantu cek kode yang sesuai dan mendampingi akta perubahannya bersama notaris.</dd></div>
      <div><dt>Perubahan data perusahaan</dt><dd>Data usaha seperti alamat, nama, atau bidang usaha diperbarui lewat OSS. Jika yang berubah tercantum di akta, perubahannya lewat akta perubahan di notaris.</dd></div>
      <div><dt>RUPS Tahunan PT</dt><dd>Rapat Umum Pemegang Saham tahunan untuk PT. Hubungi kami untuk detail kebutuhan RUPS perusahaan Anda.</dd></div>
     </dl>`),
    sec('harga', 'Harga', `<h2>Harga perubahan perusahaan</h2>${priceRows(S.filter(s => s.c === 'perusahaan'))}<p class="src">Harga jasa RAVEND ${BRAND.priceYear}.</p>`),
    processSec(),
  ],
  faq: [
    ['Apakah izin lama saya masih berlaku setelah KBLI 2025?', 'Ya. Izin yang terbit sebelum KBLI 2025 tetap berlaku, dan KBLI 2025 tidak mewajibkan izin baru.'],
    ['Apakah semua perusahaan harus membuat akta perubahan karena KBLI 2025?', 'Tidak. Jika kodenya hanya berpindah otomatis, akta tidak perlu diubah. Akta perubahan diperlukan jika maksud dan tujuan di akta perlu disesuaikan, misalnya karena kode lama pecah menjadi beberapa kode baru.'],
    ['Usaha saya perorangan, bukan PT atau CV. Bagaimana?', 'Usaha perorangan cukup menyesuaikan KBLI di OSS, tanpa akta.'],
    ['Berapa biaya perubahan KBLI?', 'Mulai Rp3,9 juta. Perubahan data perusahaan dan perubahan lainnya mulai Rp2,5 juta, RUPS Tahunan PT mulai Rp1,75 juta.'],
  ],
});

/* ---------- Perizinan proyek ---------- */
svcPage('perizinan-proyek.html', {
  title: 'Jasa Perizinan Proyek: PBG, SLF, UKL-UPL, Andalalin · RAVEND', desc: 'Pendampingan perizinan proyek bangunan: PBG, SLF, UKL-UPL, dan Andalalin. Harga disusun sesuai kebutuhan proyek setelah konsultasi.',
  kicker: 'Proyek bangunan', h1: 'Perizinan proyek: PBG, SLF, UKL-UPL, dan Andalalin', lead: 'Pendampingan perizinan untuk proyek bangunan. Karena setiap proyek berbeda, harganya disusun sesuai kebutuhan setelah konsultasi.',
  facts: [['Harga', 'sesuai kebutuhan proyek'], ['Biaya terpisah', 'retribusi dan tenaga ahli'], ['Langkah pertama', 'kirim gambaran proyek']],
  primary: 'pbg', incl: ['Penawaran disusun per proyek', 'Konsultasi gratis sebelum penawaran'],
  sections: [
    sec('izin', 'Jenis izin', `<h2>Izin yang kami dampingi</h2><dl class="defs">${S.filter(s => s.c === 'proyek').map(s => `<div><dt>${s.n}</dt><dd>${s.d}</dd></div>`).join('')}</dl>`),
    sec('harga', 'Harga', `<h2>Kenapa harganya sesuai kebutuhan?</h2>
     <div class="cols2"><div><h3>Setiap proyek berbeda</h3><p>Jenis bangunan, lokasi, dan ukuran proyek menentukan dokumen dan pekerjaan yang dibutuhkan.</p></div><div><h3>Biaya pihak lain terpisah</h3><p>Retribusi dan biaya tenaga ahli dihitung terpisah dari jasa RAVEND.</p></div></div>
     <p class="muted">Ceritakan jenis, lokasi, dan ukuran proyek Anda. Kami susun penawarannya.</p>`),
    processSec(),
  ],
  closeTitle: 'Punya rencana proyek? Konsultasikan dulu',
});

/* ---------- Pilih bentuk usaha ---------- */
const QUIZ_FAQ = [
  ['Apakah hasil pilihan ini mengikat?', 'Tidak. Hasilnya adalah gambaran berdasarkan jawaban Anda. Diskusikan dulu lewat WhatsApp sebelum memutuskan, konsultasinya gratis.'],
  ['Apakah CV atau PT baru bisa memakai PPh final 0,5%?', 'Tidak. Sejak PP 20/2026, tarif itu khusus untuk orang pribadi, PT Perorangan, dan koperasi.'],
  ['Apakah modal PT harus Rp50 juta?', 'Tidak lagi. Modal dasar ditentukan oleh para pendiri, dan minimal 25% dari modal dasar harus disetor.'],
];
render('bentuk-usaha.html', {title: 'CV, PT Perorangan, atau PT? Bantu Pilih · RAVEND', desc: 'Bandingkan CV, PT Perorangan, dan PT: jumlah pendiri, status hukum, tanggung jawab, pajak, dan harga pendirian di RAVEND. Jawab tiga pertanyaan singkat.', crumbsLd: [['Beranda', 'index.html'], ['Pilih bentuk usaha', 'bentuk-usaha.html']], faqLd: QUIZ_FAQ}, `
<section class="phero">
 <div class="wrap">
  ${crumbs([['Beranda', 'index.html'], ['Pilih bentuk usaha', 'bentuk-usaha.html']])}
  ${label('Pendirian usaha')}
  <h1>CV, PT Perorangan, atau PT?</h1>
  <p class="lead">Ketiganya sah untuk menjalankan usaha, tetapi berbeda di jumlah pendiri, status hukum, tanggung jawab, dan pajak. Jawab pertanyaan di bawah, lalu lihat perbandingan lengkapnya.</p>
 </div>
</section>
<section class="sec tight">
 <div class="wrap qwrap">
  <div class="qmain">
  <div class="quiz js-only" data-quiz>
   <div class="quiz-step" data-step="q1">
    <p class="label">Pertanyaan 1 dari 3</p>
    <h2>Berapa orang yang akan menjadi pendiri atau pemilik?</h2>
    <div class="opts"><button type="button" data-a="sendiri">Saya sendiri</button><button type="button" data-a="bersama">Dua orang atau lebih</button></div>
   </div>
   <div class="quiz-step" data-step="q2a" hidden>
    <p class="label">Pertanyaan 2 dari 3</p>
    <h2>Apakah usaha Anda termasuk mikro atau kecil?</h2>
    <p class="muted">Kriteria modal dan penjualan ada di <a href="#kriteria">tabel skala usaha</a>.</p>
    <div class="opts"><button type="button" data-a="umk">Ya, mikro atau kecil</button><button type="button" data-a="menengah">Tidak, sudah menengah atau lebih</button><button type="button" data-a="ragu">Belum tahu</button></div>
   </div>
   <div class="quiz-step" data-step="q2b" hidden>
    <p class="label">Pertanyaan 2 dari 3</p>
    <h2>Apakah ada investor dari luar negeri (penanaman modal asing)?</h2>
    <div class="opts"><button type="button" data-a="pma">Ya</button><button type="button" data-a="lokal">Tidak</button></div>
   </div>
   <div class="quiz-step" data-step="q3" hidden>
    <p class="label">Pertanyaan 3 dari 3</p>
    <h2>Bagaimana tanggung jawab para pemilik yang Anda inginkan?</h2>
    <div class="opts"><button type="button" data-a="terbatas">Terbatas sebesar saham (badan hukum)</button><button type="button" data-a="sekutu">Sekutu aktif dan pasif, tidak perlu badan hukum</button><button type="button" data-a="ragu2">Belum tahu</button></div>
   </div>
   <div class="quiz-res" data-result tabindex="-1" hidden></div>
   <div class="quiz-nav"><button type="button" class="quiz-back" data-back hidden>Kembali</button></div>
  </div>
  <noscript><p class="muted">Aktifkan JavaScript untuk memakai tiga pertanyaan singkat. Perbandingan lengkapnya ada di bawah.</p></noscript>
  </div>
  <aside class="qside" aria-label="Sekilas tiga bentuk usaha">
   <p class="label">Sekilas</p>
   ${FORMS.map((f, i) => `<a class="qcard" href="${f.file}"><span class="qcard-top"><b>${f.n}</b><span>mulai <b>${f.from}</b></span></span><span class="qcard-row">${COMPARE[0][i + 1]}</span><span class="qcard-row muted">${COMPARE[1][i + 1]}</span></a>`).join('')}
   <a class="qside-more" href="#perbandingan">Lihat perbandingan lengkap ${ic('arrow')}</a>
  </aside>
 </div>
</section>
<section class="sec" id="perbandingan">
 <div class="wrap">
  ${intro('Perbandingan lengkap', 'dari jumlah pendiri sampai harga pendirian.')}
  ${compareTable()}
  <div class="cmp-links">${FORMS.map(f => `<a class="btn btn-o" href="${f.file}">${f.n}: lihat detail</a>`).join('')}</div>
 </div>
</section>
<section class="sec alt" id="kriteria">
 <div class="wrap narrow">
  ${intro('Skala usaha mikro, kecil, dan menengah', 'menentukan apakah PT Perorangan bisa dipilih.')}
  ${umkTable()}
 </div>
</section>
<section class="sec">
 <div class="wrap faq-wrap">
  <div>${intro('Sebelum memutuskan.')}</div>
  ${faq(QUIZ_FAQ)}
 </div>
</section>
`);

/* ---------- FAQ ---------- */
const FAQ_GROUPS = [
  ['Umum', [
    ['Berapa biaya jasa RAVEND?', 'Harga mulai Rp250.000. Beberapa contoh: NIB mulai Rp300.000, Paket NIB + NPWP Rp500.000, PT Perorangan mulai Rp1,4 juta, CV mulai Rp2,5 juta, PT mulai Rp4,5 juta. Daftar lengkapnya ada di <a href="layanan.html#daftar">Layanan &amp; harga</a>.'],
    ['Apakah konsultasinya gratis?', 'Ya. Anda bisa bertanya lewat WhatsApp atau DM Instagram tanpa biaya, sebelum memutuskan memesan.'],
    ['Apakah harganya sudah termasuk biaya pihak ketiga?', 'Untuk pendirian usaha, akta dibuat bersama notaris partner dan biaya pihak ketiga dikonfirmasi terlebih dahulu. Untuk perizinan proyek, retribusi dan biaya tenaga ahli dihitung terpisah.'],
    ['Bagaimana cara memesan?', 'Empat langkah: konsultasi, kirim dokumen, proses pengurusan, dan dokumen selesai. Mulai dari tombol WhatsApp di halaman mana pun, atau susun pesanan di <a href="layanan.html#daftar">daftar harga</a>.'],
    ['Lewat kontak mana saya bisa menghubungi RAVEND?', `WhatsApp ${BRAND.wa.map(w => w.label).join(' atau ')}, Instagram ${BRAND.ig.handle}, dan email ${BRAND.email}. Semua kontak resmi tercantum di <a href="kontak.html">halaman kontak</a>.`],
  ]],
  ['Pendirian usaha', [
    ['Pilih CV, PT Perorangan, atau PT?', 'Jawab tiga pertanyaan di <a href="bentuk-usaha.html">Pilih bentuk usaha</a> dan lihat tabel perbandingannya. Atau ceritakan rencana usaha Anda, kami bantu pilihkan.'],
    ['Apakah modal PT harus Rp50 juta?', 'Tidak lagi. Modal dasar ditentukan oleh para pendiri, dan minimal 25% dari modal dasar harus disetor.'],
    ['Apakah CV atau PT baru bisa memakai PPh final 0,5%?', 'Tidak. Sejak PP 20/2026, tarif itu khusus untuk orang pribadi, PT Perorangan, dan koperasi.'],
  ]],
  ['NIB & NPWP', [
    ['Apakah NIB punya masa berlaku?', 'Tidak. NIB berlaku selama usaha Anda berjalan, tetapi datanya perlu diperbarui lewat OSS jika berubah.'],
    ['Pajak saya Rp0. Apakah tetap harus lapor SPT?', 'Ya. Pemilik NPWP aktif tetap wajib melapor SPT Tahunan walaupun pajaknya nihil.'],
  ]],
  ['Sertifikasi produk', [
    ['Apakah produk makanan UMKM wajib bersertifikat halal?', 'Ya, sejak 18 Oktober 2026. Salah satu syarat pertamanya adalah NIB.'],
    ['Harga sertifikasi dihitung per apa?', 'Per produk. Lihat <a href="sertifikasi-produk.html">sertifikasi produk</a>.'],
  ]],
  ['KBLI 2025', [
    ['Apakah izin lama saya masih berlaku?', 'Ya. Izin yang terbit sebelum KBLI 2025 tetap berlaku. Lihat <a href="perubahan-perusahaan.html">perubahan perusahaan</a> jika akta perlu disesuaikan.'],
  ]],
];
render('faq.html', {title: 'FAQ · RAVEND', desc: 'Pertanyaan yang sering ditanyakan tentang RAVEND: biaya, konsultasi, pendirian usaha, NIB dan NPWP, sertifikasi produk, dan KBLI 2025.', crumbsLd: [['Beranda', 'index.html'], ['FAQ', 'faq.html']], faqLd: FAQ_GROUPS.flatMap(g => g[1])}, `
<section class="phero">
 <div class="wrap">
  ${crumbs([['Beranda', 'index.html'], ['FAQ', 'faq.html']])}
  <h1>Pertanyaan yang sering ditanyakan</h1>
  <p class="lead">Belum menemukan jawabannya? Tanyakan langsung lewat WhatsApp, konsultasinya gratis.</p>
 </div>
</section>
<section class="sec tight">
 <div class="wrap">${FAQ_GROUPS.map(([t, items]) => `
  <div class="fgroup"><h2>${t}</h2>${faq(items)}</div>`).join('')}
 </div>
</section>
`);

/* ---------- Kontak ---------- */
render('kontak.html', {title: 'Kontak RAVEND', desc: `Hubungi RAVEND lewat WhatsApp ${BRAND.wa.map(w => w.label).join(' atau ')}, Instagram ${BRAND.ig.handle}, atau email ${BRAND.email}. Konsultasi gratis.`, crumbsLd: [['Beranda', 'index.html'], ['Kontak', 'kontak.html']]}, `
<section class="phero">
 <div class="wrap">
  ${crumbs([['Beranda', 'index.html'], ['Kontak', 'kontak.html']])}
  <h1>Hubungi RAVEND</h1>
  <p class="lead">Konsultasi gratis lewat WhatsApp, DM Instagram, atau email. Ceritakan usaha Anda dan izin yang Anda butuhkan.</p>
 </div>
</section>
<div class="wrap contact-grid">
 <section aria-labelledby="k-resmi">
  <h2 id="k-resmi">Kontak resmi</h2>
  <div class="chans">
   ${BRAND.wa.map((w, i) => `<a class="chan" href="https://wa.me/${w.num}" rel="noopener">${ic('wa')}<span><small>WhatsApp ${i + 1}</small><b class="num">${w.label}</b></span>${ic('arrow')}</a>`).join('')}
   <a class="chan" href="${BRAND.ig.url}" rel="noopener">${ic('ig')}<span><small>Instagram</small><b>${BRAND.ig.handle}</b></span>${ic('arrow')}</a>
   <a class="chan" href="mailto:${BRAND.email}">${ic('mail')}<span><small>Email</small><b>${BRAND.email}</b></span>${ic('arrow')}</a>
  </div>
  <p class="official">${ic('shield')}<span>Ini adalah kontak resmi RAVEND. Pastikan Anda menghubungi nomor, akun, dan email yang tercantum di halaman ini.</span></p>
 </section>
 <section class="composer-box" aria-labelledby="k-pesan">
  <h2 id="k-pesan">Tulis pesan</h2>
  <p class="muted">Pesan Anda disusun di sini lalu dibuka di WhatsApp. Anda tetap bisa mengubahnya sebelum mengirim.</p>
  <form class="composer" action="https://wa.me/${WA1}" method="get" data-composer>
   <label for="c-nama">Nama <span class="opt">(opsional)</span></label>
   <input class="inp" id="c-nama" name="nama" type="text" maxlength="60" autocomplete="name" placeholder="Misalnya: Budi">
   <label for="c-layanan">Layanan</label>
   <select class="sel" id="c-layanan" name="layanan"><option value="">Belum tahu, mau konsultasi dulu</option>${CATS.map(c => `<optgroup label="${c.t}">${S.filter(s => s.c === c.id).map(s => `<option value="${s.id}">${s.n}</option>`).join('')}</optgroup>`).join('')}</select>
   <label for="c-pesan">Ceritakan kebutuhan Anda</label>
   <textarea class="inp" id="c-pesan" name="text" rows="4" maxlength="800" placeholder="Misalnya: saya jualan kue kering dari rumah dan ingin mendaftarkan usaha."></textarea>
   <fieldset class="to"><legend>Kirim ke</legend>${BRAND.wa.map((w, i) => `<label><input type="radio" name="ke" value="${w.num}"${i === 0 ? ' checked' : ''}> <span class="num">${w.label}</span></label>`).join('')}</fieldset>
   <button class="btn btn-w btn-block no-js-only" type="submit">${ic('wa')}<span>Buka di WhatsApp</span></button>
   <a class="btn btn-w btn-block js-only" href="https://wa.me/${WA1}" rel="noopener" data-composer-send>${ic('wa')}<span>Buka di WhatsApp</span></a>
   <p class="fine">${LEAD_API ? 'Saat Anda menekan tombol, isian ini dibuka di WhatsApp dan salinannya dikirim ke RAVEND untuk ditindaklanjuti.' : 'Formulir ini tidak menyimpan data. Isinya hanya dipakai untuk menyusun pesan WhatsApp di perangkat Anda.'}</p>
  </form>
 </section>
</div>
`);

/* ---------- Privasi ---------- */
render('privasi.html', {title: 'Privasi · RAVEND', desc: 'Data apa yang dipakai situs RAVEND: tanpa cookie dan tanpa pelacak. Tombol WhatsApp hanya membuka aplikasi dengan pesan yang bisa Anda ubah.', crumbsLd: [['Beranda', 'index.html'], ['Privasi', 'privasi.html']]}, `
<section class="phero">
 <div class="wrap">
  ${crumbs([['Beranda', 'index.html'], ['Privasi', 'privasi.html']])}
  <h1>Privasi di situs ini</h1>
  <p class="lead">Ringkasnya: situs ini tidak memakai cookie dan tidak memasang pelacak.${LEAD_API ? '' : ' Isian Anda tidak disimpan.'}</p>
 </div>
</section>
<section class="sec tight">
 <div class="wrap narrow prose">
  <h2>Yang terjadi saat Anda memakai situs ini</h2>
  <p><b>Tombol dan formulir WhatsApp</b> hanya menyusun teks pesan di perangkat Anda, lalu membuka WhatsApp. Pesan baru terkirim setelah Anda menekan kirim di WhatsApp.</p>
  <p><b>Pilihan di daftar harga dan di halaman pilih bentuk usaha</b> diproses di browser Anda dan hilang saat halaman ditutup.</p>
  ${LEAD_API ? '<p><b>Salinan permintaan.</b> Saat Anda menekan tombol kirim di daftar harga atau formulir kontak, isian yang sama juga dikirim ke server RAVEND supaya permintaan Anda bisa ditindaklanjuti. Data itu hanya dipakai untuk menghubungi Anda soal permintaan tersebut.</p>' : ''}
  <p><b>Tidak ada cookie atau alat analitik</b> di situs ini. Gambar, ikon dan huruf dimuat dari situs ini sendiri, tanpa layanan pihak ketiga.</p>
  <h2>Dokumen yang Anda kirim</h2>
  <p>Dokumen untuk pengurusan izin dikirim lewat percakapan dengan kontak resmi RAVEND, bukan lewat situs ini. Tanyakan langsung kepada kami jika Anda punya pertanyaan tentang penggunaan dokumen Anda.</p>
 </div>
</section>
`);

/* ---------- 404 ---------- */
render('404.html', {title: 'Halaman tidak ditemukan · RAVEND', desc: 'Halaman yang Anda cari tidak ada di situs RAVEND. Pilih salah satu tujuan di halaman ini.'}, `
<section class="nf">
 <div class="wrap nf-grid">
  <div>
   ${raven()}
   ${label('404')}
   <h1>Halaman ini tidak ditemukan</h1>
   <p class="lead">Mungkin alamatnya salah ketik atau halamannya sudah dipindahkan. Coba salah satu tujuan berikut.</p>
  </div>
  <nav class="nf-links" aria-label="Tujuan">
   <a href="index.html">Beranda${ic('arrow')}</a>
   <a href="layanan.html#daftar">Layanan &amp; harga${ic('arrow')}</a>
   <a href="bentuk-usaha.html">Pilih bentuk usaha${ic('arrow')}</a>
   <a href="faq.html">Pertanyaan umum${ic('arrow')}</a>
   <a href="${waMsg(['saya tidak menemukan halaman yang saya cari di website.'])}" rel="noopener">Tanya lewat WhatsApp${ic('wa')}</a>
  </nav>
 </div>
</section>
`);

/* ---------- hosting files ---------- */
const CSP = [
  "default-src 'self'", `script-src '${INLINE_HASH}'`, "style-src 'self'", "img-src 'self' data:",
  "connect-src 'self'", "font-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action https://wa.me", "frame-ancestors 'none'",
].join('; ');
const HEADERS = {
  'Content-Security-Policy': CSP,
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-Frame-Options': 'DENY',
};
writeFileSync(join(OUT, '_headers'), `/*\n${Object.entries(HEADERS).map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n/assets/*\n  Cache-Control: public, max-age=604800\n/*.html\n  Cache-Control: no-cache\n`);
mkdirSync(join(OUT, 'src', 'out'), {recursive: true});
writeFileSync(join(OUT, 'src', 'out', 'headers.json'), JSON.stringify(HEADERS, null, 1));
writeFileSync(join(OUT, 'src', 'out', 'allowed-prices.json'), JSON.stringify([...new Set([...S.map(s => s.p).filter(Boolean), ...PAGES.map(p => p.from).filter(Boolean), ...FACT_AMOUNTS])]));
if (SITE_URL) {
  writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ALL_FILES.filter(f => f !== '404.html').map(f => `<url><loc>${abs(f)}</loc></url>`).join('\n')}\n</urlset>\n`);
  writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
}
console.log(`built ${ALL_FILES.length} pages${SITE_URL ? ' + sitemap/robots for ' + SITE_URL : ' (no SITE_URL: canonical/sitemap skipped)'}${LEAD_API ? ' with lead API ' + LEAD_API : ''}`);
