// RAVEND's own drawings: hand-written SVG, no icon library, no stock art.
// Style: ink line (2.5 on a ~64 grid), paper parts in white, colour printed off-register (offset by +4/+3).
// Colours come from CSS classes so the palette lives in one place (see .art rules in style.css):
//   o = ink outline only · w = white paper + ink outline · k = ink fill · c / ct = page/category colour (var(--c) / var(--ct)) + outline
//   co / cto = colour or tint fill + ink outline · bmo = light blue fill + outline
//   b r a g = blue/red/amber/green fill (no stroke) · bm = light blue fill · rs = red stroke (stamp ink)

const svg = (vb, body, cls = '', label = '') =>
  `<svg class="art ${cls}" viewBox="${vb}"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"'}>${body}</svg>`;

/* ---------- the raven (RAVEND's mascot, redrawn) ---------- */
const RAVEN = `
<path class="b" d="M46 78c-10 24-6 52 18 60 24 6 40-12 38-36-2-18-12-30-26-32z" transform="translate(6 5)"/>
<path class="k" d="M30 110 8 130l16-2-6 12 22-20z"/>
<path class="k" d="M40 72c-10 24-6 52 18 60 24 6 40-12 38-36-2-18-12-30-26-32z"/>
<path class="bmo" d="M40 84c18-2 30 14 26 36-12 4-26-2-30-16z"/>
<path class="o thin" d="M44 96l14 5M42 104l15 7M44 112l12 6"/>
<circle class="k" cx="72" cy="46" r="25"/>
<path class="k" d="M58 28l3-14 8 10 6-11 4 13z"/>
<path class="a" d="M93 41l23 7-23 7z"/><path class="o" d="M93 41l23 7-23 7zM94 48h15"/>
<g class="eye"><circle class="wf" cx="81" cy="40" r="8.5"/><circle class="k" cx="83.5" cy="40.5" r="4.4"/><circle class="wf" cx="85" cy="38.6" r="1.4"/></g>
<circle class="rm" cx="71" cy="56" r="4"/>
<path class="ln-a" d="M60 132v8M74 132v8M55 140h10M69 140h10"/>`;
export const raven = (cls = '') => svg('0 0 124 146', RAVEN, `raven ${cls}`);

/* ---------- hero scene: the raven on a stack of folders, a stamp coming down on a signed sheet ---------- */
export const heroScene = () => svg('0 0 540 470', `
<path class="b" d="M70 452V228a200 200 0 0 1 400 0v224z"/>
<path class="o thin" d="M58 440V216a200 200 0 0 1 400 0v224"/>
<path class="o" d="M24 452h492"/>
<g transform="rotate(-5 268 290)">
 <path class="bt" d="M190 164h150l30 30v216H190z" transform="translate(8 7)"/>
 <path class="w" d="M190 164h150l30 30v216H190z"/>
 <path class="ct-amber" d="M340 164v30h30z"/><path class="o" d="M340 164v30h30"/>
 <path class="o s6" d="M212 192h78"/>
 <path class="o thin" d="M212 216h130M212 232h120M212 248h134M212 264h96M212 292h126M212 308h110M212 324h70"/>
 <path class="o" d="M216 376c8-14 16-16 15-2 0 8 10-12 18-6 6 5 0 12 12 4s12-10 24-2"/>
 <g class="stampmark"><circle class="rs" cx="318" cy="362" r="30"/><circle class="rs thin" cx="318" cy="362" r="22"/><text class="rs-t" x="318" y="367" text-anchor="middle">RAVEND</text></g>
 <path class="o s3" d="M206 150v-26a9 9 0 0 1 18 0v38a6 6 0 0 1-12 0v-30"/>
</g>
<g class="stamp-tool">
 <path class="o" d="M352 104l-16-8M350 124h-20M356 86l-10-14"/>
 <circle class="r" cx="404" cy="62" r="20" transform="translate(4 3)"/><circle class="o" cx="404" cy="62" r="20"/>
 <path class="w" d="M394 80h20v34h-20z"/>
 <path class="a" d="M366 114h76v28h-76z" transform="translate(4 3)"/><path class="o" d="M366 114h76v28h-76z"/>
 <path class="k" d="M370 142h68v9h-68z"/>
</g>
<g>
 <path class="g" d="M36 412h176v22H36z" transform="translate(5 4)"/><path class="o" d="M36 412h176v22H36z"/><path class="w" d="M48 404h40l6 8H48z"/>
 <path class="a" d="M46 388h166v24H46z" transform="translate(5 4)"/><path class="o" d="M46 388h166v24H46z"/><path class="w" d="M150 380h44l6 8h-50z"/>
 <path class="r" d="M30 434h188v18H30z" transform="translate(5 4)"/><path class="o" d="M30 434h188v18H30z"/>
</g>
<g transform="translate(40 206) scale(1.3)">${RAVEN}</g>
<circle class="a" cx="486" cy="150" r="7"/><circle class="g" cx="70" cy="190" r="6"/><path class="o thin" d="M480 250c12 4 18 14 16 26M60 300c-10 6-14 16-10 28"/>`, 'hero-art', 'Ilustrasi RAVEND: burung gagak di atas tumpukan map, cap stempel di atas dokumen yang ditandatangani');


/* a small raven (head + body) for spot drawings; x,y = feet centre, k = scale, f = face left */
const mini = (x, y, k = 1, f = false) => `<g transform="translate(${x} ${y}) scale(${f ? -k : k} ${k})">
<path class="k" d="M-9 0c-3-9 0-17 7-19l2-1c8 0 11 8 9 15-1 4-4 5-8 5z"/>
<circle class="k" cx="1" cy="-22" r="7.5"/>
<path class="a" d="M7.5-24.5l7 2.5-7 2.5z"/><path class="o thin" d="M7.5-24.5l7 2.5-7 2.5z"/>
<circle class="wf" cx="3.6" cy="-23.6" r="2.6"/><circle class="k" cx="4.3" cy="-23.4" r="1.3"/>
<path class="bmo thin" d="M-7-14c5 0 8 5 6 11-4 1-7-2-8-6z"/>
<path class="ln-a thin" d="M-3 0v3M3 0v3"/></g>`;

/* ---------- spot drawings for the seven service pages (64 x 56) ---------- */
const SPOTS = {
  'nib-npwp.html': `
<path class="c" d="M12 15h44v30H12z" transform="translate(4 3)"/>
<path class="w" d="M8 12h44v30H8z"/>
<path class="cto" d="M12 17h15v20H12z"/>
${mini(19.5, 36, .62)}
<path class="o" d="M31 21h15M31 27h12"/><path class="o thin" d="M31 34v4M34 34v4M36.5 34v4M40 34v4M42.5 34v4M45 34v4"/>`,
  'pt-perorangan.html': `
<path class="c" d="M8 46h30v5H8z" transform="translate(3 2)"/><path class="w" d="M8 46h30v5H8z"/>
${mini(22, 46, 1.15)}
<path class="c" d="M38 30h18v14H38z" transform="translate(3 2)"/><path class="w" d="M38 30h18v14H38z"/><path class="o" d="M43 30v-4h8v4M38 36h18"/>
<path class="o thin" d="M30 29c3-1 5 0 8 2"/>`,
  'pendirian-cv.html': `
<path class="c" d="M6 46h52v5H6z" transform="translate(3 2)"/><path class="w" d="M6 46h52v5H6z"/>
${mini(20, 46, 1.05)}
${mini(44, 46, .9, true)}
<path class="co" d="M27 30h10v7H27z"/><path class="o thin" d="M29 33h6"/>`,
  'pendirian-pt.html': `
<path class="c" d="M8 22 32 8l24 14z" transform="translate(4 3)"/>
<path class="co" d="M8 22 32 8l24 14z"/><path class="w" d="M10 22h44v5H10z"/>
<path class="o s3" d="M16 29v14M25 29v14M39 29v14M48 29v14"/>
<path class="cto" d="M7 43h50v7H7z"/><circle class="k" cx="32" cy="17" r="2"/>`,
  'sertifikasi-produk.html': `
<path class="w" d="M12 20h22v26a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3z"/>
<path class="c" d="M10 13h26v7H10z"/><path class="o" d="M10 13h26v7H10z"/>
<path class="ct" d="M16 28h14v10H16z"/><path class="o" d="M16 28h14v10H16z"/>
<path class="o" d="M42 46l-3 8 5-2 2 5 2-8M50 46l3 8-5-2-2 5"/>
<circle class="k" cx="46" cy="37" r="10" transform="translate(3 2)"/><circle class="co" cx="46" cy="37" r="10"/>
<path class="o" d="M41.5 37.5l3 3 6-6"/>`,
  'perubahan-perusahaan.html': `
<path class="c" d="M12 8h24l8 8v34H12z" transform="translate(4 3)"/>
<path class="w" d="M12 8h24l8 8v34H12z"/><path class="o" d="M36 8v8h8"/>
<path class="o thin" d="M18 22h18M18 28h20M18 34h12"/>
<path class="co" d="M30 46 50 20l6 5-20 26-8 2z"/><path class="o" d="M46 25l6 5M30 46l6 5"/>`,
  'perizinan-proyek.html': `
<path class="c" d="M28 30h24v20H28z" transform="translate(4 3)"/>
<path class="o s3" d="M14 52V10M8 12h48M46 12v14"/>
<path class="o thin" d="M14 14l5 5-5 5 5 5-5 5 5 5-5 5"/>
<path class="k" d="M6 12h9v6H6z"/><path class="o" d="M46 26c0 5-6 5-6 0"/>
<path class="w" d="M28 30h24v20H28z"/><path class="o thin" d="M33 36h4M43 36h4M33 43h4M43 43h4"/>`,
};
export const spot = (file, cls = '') => svg('0 0 64 56', SPOTS[file] || '', `spot ${cls}`);

/* ---------- the four steps ---------- */
const STEP_ART = [
  `<path class="w" d="M6 8h32v18H20l-8 7v-7H6z"/><path class="o thin" d="M12 15h20M12 20h14"/>
   <path class="c" d="M26 24h32v18h-6v7l-8-7H26z" transform="translate(3 2)"/><path class="w" d="M26 24h32v18h-6v7l-8-7H26z"/><circle class="k" cx="34" cy="33" r="1.8"/><circle class="k" cx="42" cy="33" r="1.8"/><circle class="k" cx="50" cy="33" r="1.8"/>`,
  `<path class="w" d="M16 6h30v26H16z"/><path class="o thin" d="M21 13h20M21 18h16M21 23h18"/>
   <path class="c" d="M8 22h48v28H8z" transform="translate(3 2)"/><path class="w" d="M8 22h48v28H8z"/><path class="o" d="M8 22l24 16 24-16"/>`,
  `<circle class="c" cx="32" cy="10" r="6" transform="translate(3 2)"/><circle class="w" cx="32" cy="10" r="6"/>
   <path class="w" d="M28 16h8v12h-8z"/><path class="c" d="M16 28h32v10H16z"/><path class="o" d="M16 28h32v10H16z"/><path class="k" d="M18 38h28v4H18z"/>
   <path class="o thin" d="M10 50h44M8 22l-4-3M56 22l4-3"/>`,
  `<path class="w" d="M6 8h42v32H6z"/><path class="o s4" d="M12 15h24"/><path class="o thin" d="M12 22h28M12 27h22M12 32h26"/>
   <path class="o" d="M42 44l-3 9 5-2 2 5 2-9M50 44l3 9-5-2-2 5"/>
   <circle class="c" cx="46" cy="38" r="9" transform="translate(3 2)"/><circle class="w" cx="46" cy="38" r="9"/><path class="o" d="M42 38.5l2.6 2.6 5-5"/>`,
];
export const stepArt = (i, cls = '') => svg('0 0 64 56', STEP_ART[i], `spot ${cls}`);

/* ---------- small hand-drawn marks ---------- */
// marker swash drawn under a word (used as a CSS background via data URI in style.css; kept here for reference)
export const swash = () => svg('0 0 200 24', `<path class="a-st" d="M4 16c30-8 70-10 112-8 28 1 52 3 80 0"/>`, 'swash');
export const doodleArrow = (cls = '') => svg('0 0 80 60', `<path class="o" d="M6 10c18 2 40 10 52 28M48 40l12 0 0-12"/>`, `doodle ${cls}`);
