// Optional zero-dependency server for self-hosting the RAVEND site (VPS / any Node 18+ host).
//   node src/server.mjs                 -> http://localhost:8080
//   PORT=3000 LEADS_FILE=/var/lib/ravend/permintaan.jsonl node src/server.mjs
// Serves the generated site with the same security headers as _headers, a real 404 page,
// and POST /api/permintaan (only useful when the site was built with RAVEND_LEAD_API=/api/permintaan).
import {createServer} from 'node:http';
import {readFile, appendFile, mkdir, stat} from 'node:fs/promises';
import {readFileSync, statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join, normalize, extname} from 'node:path';
import {validate, compose, waLink} from './lead.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// headers.json is rewritten by every build (the CSP carries the inline-script hash), so reload it when it changes
const HFILE = join(ROOT, 'src', 'out', 'headers.json');
let HEADERS = {}, hMtime = 0;
const headers = () => { const m = statSync(HFILE).mtimeMs; if (m !== hMtime) { HEADERS = JSON.parse(readFileSync(HFILE, 'utf8')); hMtime = m; } return HEADERS; };
const LEADS_FILE = process.env.LEADS_FILE || join(ROOT, 'data', 'permintaan.jsonl');
const MIME = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon', '.woff2': 'font/woff2'};
const PUBLIC = /^\/(?:[a-z0-9\-]+\.html|assets\/(?:fonts\/)?[a-z0-9\-]+\.[a-z0-9]+|sitemap\.xml|robots\.txt)?$/i; // never serve src/, data/, research/ or dotfiles

// tiny in-memory rate limit: 10 requests per 10 minutes per IP
const hits = new Map();
const limited = ip => {
  const now = Date.now(), win = 10 * 60 * 1000, arr = (hits.get(ip) || []).filter(t => now - t < win);
  arr.push(now); hits.set(ip, arr);
  return arr.length > 10;
};

const send = (res, code, body, type = 'text/plain; charset=utf-8', extra = {}) => {
  res.writeHead(code, {...headers(), 'Content-Type': type, ...extra});
  res.end(body);
};
const json = (res, code, obj) => send(res, code, JSON.stringify(obj), 'application/json; charset=utf-8', {'Cache-Control': 'no-store'});

const readBody = req => new Promise((resolve, reject) => {
  let size = 0; const chunks = [];
  req.on('data', c => { size += c.length; if (size > 10_000) { reject(new Error('too large')); req.destroy(); } else chunks.push(c); });
  req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
  req.on('error', reject);
});

export const handler = async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();

  if (url.pathname === '/healthz') return json(res, 200, {ok: true});

  if (url.pathname === '/api/permintaan') {
    if (req.method !== 'POST') return json(res, 405, {ok: false, error: 'method not allowed'});
    if (!String(req.headers['content-type'] || '').startsWith('application/json')) return json(res, 415, {ok: false, error: 'gunakan application/json'});
    if (limited(ip)) return json(res, 429, {ok: false, error: 'terlalu banyak permintaan, coba lagi nanti'});
    let body;
    try { body = JSON.parse(await readBody(req)); } catch { return json(res, 400, {ok: false, error: 'JSON tidak valid'}); }
    const v = validate(body);
    if (!v.ok) return json(res, v.error === 'spam' ? 200 : 422, v.error === 'spam' ? {ok: true} : {ok: false, error: v.error});
    const text = compose(v.value);
    await mkdir(dirname(LEADS_FILE), {recursive: true});
    await appendFile(LEADS_FILE, JSON.stringify({t: new Date().toISOString(), ...v.value}) + '\n');
    return json(res, 201, {ok: true, wa: waLink(text)});
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
  let path = url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname);
  if (!/\.[a-z0-9]+$/i.test(path) && PUBLIC.test(path + '.html')) path += '.html';
  const file = normalize(join(ROOT, path));
  if (!PUBLIC.test(path) || !file.startsWith(ROOT)) return notFound(res);
  try {
    const st = await stat(file);
    if (!st.isFile()) return notFound(res);
    const data = await readFile(file);
    const ext = extname(file);
    return send(res, 200, req.method === 'HEAD' ? '' : data, MIME[ext] || 'application/octet-stream', {'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=604800'});
  } catch { return notFound(res); }
};
const notFound = async res => send(res, 404, await readFile(join(ROOT, '404.html')), 'text/html; charset=utf-8', {'Cache-Control': 'no-cache'});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 8080);
  createServer((req, res) => handler(req, res).catch(() => send(res, 500, 'Server error'))).listen(port, () => console.log(`RAVEND site on http://localhost:${port}`));
}
