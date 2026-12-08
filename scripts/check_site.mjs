#!/usr/bin/env node
// Static site checker for generated service-business websites. Zero dependencies.
// Usage: node check_site.mjs <site-dir> [allowed-prices.json]
// allowed-prices.json: JSON array of exact price strings that may appear, e.g. ["Rp300.000","Rp2,5 juta"].
import {readFileSync, readdirSync, existsSync, statSync} from 'node:fs';
import {join, dirname, normalize} from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('usage: node check_site.mjs <site-dir> [allowed-prices.json]'); process.exit(2); }
const allowed = process.argv[3] ? new Set(JSON.parse(readFileSync(process.argv[3], 'utf8'))) : null;

const htmlFiles = readdirSync(dir).filter(f => f.endsWith('.html'));
const pages = Object.fromEntries(htmlFiles.map(f => [f, readFileSync(join(dir, f), 'utf8')]));
const problems = [];
const warn = (f, m) => problems.push(`${f}: ${m}`);
const ids = f => new Set([...pages[f].matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
const strip = h => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');

const titles = {}, descs = {};
for (const [f, html] of Object.entries(pages)) {
  const body = strip(html);
  const t = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const d = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!t) warn(f, 'missing <title>'); else (titles[t] ||= []).push(f);
  if (!d) warn(f, 'missing meta description'); else (descs[d] ||= []).push(f);
  if (t && t.length > 65) warn(f, `title ${t.length} chars (>65)`);
  if (d && d.length > 160) warn(f, `description ${d.length} chars (>160)`);
  const h1 = (body.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) warn(f, `${h1} <h1> elements`);
  if (!/<html[^>]+lang="/.test(html)) warn(f, 'missing html lang');
  for (const m of body.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(m[0])) warn(f, `img without alt: ${m[0].slice(0, 80)}`);
  for (const m of body.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m[0])) warn(f, 'target=_blank without rel=noopener');
  for (const m of html.matchAll(/https:\/\/wa\.me\/(\d+)(\?text=([^"'\s]*))?/g)) {
    if (!/^62\d{8,13}$/.test(m[1])) warn(f, `wa.me number not in 62… format: ${m[1]}`);
    if (m[3] && /[ \n<>]/.test(decodeURI(m[3]).replace(/%20/g, '')) && /[ <>]/.test(m[3])) warn(f, 'wa.me text not URL-encoded');
  }
  for (const m of body.matchAll(/\shref="([^"#?:]*\.html)(#([^"]+))?"/g)) {
    const target = normalize(join(dirname(f), m[1]));
    if (!pages[target] && !existsSync(join(dir, target))) warn(f, `broken link ${m[1]}`);
    else if (m[3] && pages[target] && !ids(target).has(m[3])) warn(f, `missing anchor ${m[1]}#${m[3]}`);
  }
  for (const m of body.matchAll(/\shref="#([^"]+)"/g)) if (!ids(f).has(m[1])) warn(f, `missing in-page anchor #${m[1]}`);
  for (const m of body.matchAll(/\s(?:src|href)="((?:assets|img)\/[^"?#]+)/g)) if (!existsSync(join(dir, m[1]))) warn(f, `missing file ${m[1]}`);
  if (allowed) {
    const text = body.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
    for (const m of text.matchAll(/Rp\s?\d+(?:[.,]\d+)*(?:\s(?:juta|miliar|ribu))?/g)) {
      const v = m[0].replace(/\s+/g, ' ').trim();
      if (!allowed.has(v)) warn(f, `price not in data: "${v}"`);
    }
  }
}
for (const [t, fs] of Object.entries(titles)) if (fs.length > 1) warn(fs.join(','), `duplicate title "${t}"`);
for (const [d, fs] of Object.entries(descs)) if (fs.length > 1) warn(fs.join(','), 'duplicate meta description');

const size = f => statSync(join(dir, f)).size;
const big = htmlFiles.filter(f => size(f) > 90_000);
if (big.length) console.log('note: large pages (>90 KB):', big.map(f => `${f} ${(size(f) / 1024).toFixed(0)}KB`).join(', '));

if (problems.length) { console.log(problems.join('\n')); console.log(`\n${problems.length} problem(s) in ${htmlFiles.length} pages`); process.exit(1); }
console.log(`OK: ${htmlFiles.length} pages, no problems`);
