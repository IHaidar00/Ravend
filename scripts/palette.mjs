#!/usr/bin/env node
// Palette helper: derive tints/shades from harmony colours (e.g. from Adobe Color) and check WCAG contrast.
// Usage:
//   node palette.mjs tint <hex> <amount 0-1> [towards=#ffffff]   -> mixed colour
//   node palette.mjs contrast <fg> <bg>                          -> contrast ratio + AA/AAA verdict
//   node palette.mjs check tokens.json                           -> contrast table for {"text pairs": [[fg,bg,label],...]}
const hex = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const toHex = rgb => '#' + rgb.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
export const mix = (c, amount, toward = '#FFFFFF') => { const a = hex(c), b = hex(toward); return toHex(a.map((v, i) => b[i] + (v - b[i]) * amount)); };
const lum = c => { const [r, g, b] = hex(c).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (fg, bg) => { const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x); return (a + 0.05) / (b + 0.05); };
const verdict = r => r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large text only' : 'FAIL';

if (import.meta.url === `file://${process.argv[1]}`) {
  const [cmd, a, b, c] = process.argv.slice(2);
  if (cmd === 'tint') console.log(mix(a, Number(b), c || '#FFFFFF'));
  else if (cmd === 'contrast') { const r = contrast(a, b); console.log(r.toFixed(2) + ':1 ' + verdict(r)); }
  else if (cmd === 'check') {
    const {readFileSync} = await import('node:fs');
    const pairs = JSON.parse(readFileSync(a, 'utf8'))['text pairs'];
    for (const [fg, bg, label] of pairs) { const r = contrast(fg, bg); console.log(`${verdict(r).padEnd(18)} ${r.toFixed(2).padStart(5)}:1  ${fg} on ${bg}  ${label || ''}`); }
  } else console.log('usage: palette.mjs tint <hex> <amount> [toward] | contrast <fg> <bg> | check tokens.json');
}
