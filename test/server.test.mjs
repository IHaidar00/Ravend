import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdtempSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'ravend-'));
process.env.LEADS_FILE = join(dir, 'permintaan.jsonl');
const {handler} = await import('../src/server.mjs');
let srv, base;
before(async () => { srv = createServer(handler); await new Promise(r => srv.listen(0, r)); base = `http://localhost:${srv.address().port}`; });
after(() => srv.close());

test('serves pages with security headers', async () => {
  const r = await fetch(base + '/');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /text\/html/);
  assert.match(r.headers.get('content-security-policy'), /script-src 'sha256-/);
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.match(await r.text(), /<h1>Legalitas usaha Anda/);
});

test('clean URLs and assets work, private folders do not', async () => {
  assert.equal((await fetch(base + '/layanan')).status, 200);
  assert.equal((await fetch(base + '/assets/style.css')).status, 200);
  for (const p of ['/src/data.mjs', '/research/notes.md', '/data/permintaan.jsonl', '/../etc/passwd', '/_headers', '/DESIGN.md']) {
    const r = await fetch(base + p);
    assert.equal(r.status, 404, p);
    assert.match(await r.text(), /Halaman ini tidak ditemukan/);
  }
});

test('lead endpoint validates, stores and returns a wa.me link', async () => {
  const ok = await fetch(base + '/api/permintaan', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({jenis: 'daftar-harga', nama: 'Uji', layanan: [{id: 'paket-nib-npwp'}], halaman: 'layanan.html'})});
  assert.equal(ok.status, 201);
  const j = await ok.json();
  assert.match(j.wa, /^https:\/\/wa\.me\/6281325732195\?text=/);
  assert.match(decodeURIComponent(j.wa), /Paket NIB \+ NPWP — Rp500\.000/);
  const saved = readFileSync(process.env.LEADS_FILE, 'utf8').trim().split('\n').map(l => JSON.parse(l));
  assert.equal(saved.at(-1).nama, 'Uji');
  assert.equal((await fetch(base + '/api/permintaan', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{bad'})).status, 400);
  assert.equal((await fetch(base + '/api/permintaan', {method: 'POST', headers: {'Content-Type': 'text/plain'}, body: 'x'})).status, 415);
  assert.equal((await fetch(base + '/api/permintaan')).status, 405);
  const spam = await fetch(base + '/api/permintaan', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({jenis: 'kontak', website: 'http://spam'})});
  assert.equal(spam.status, 200); // honeypot: pretend success, store nothing
  assert.equal(readFileSync(process.env.LEADS_FILE, 'utf8').trim().split('\n').length, 1);
});

test('rate limit kicks in after 10 requests', async () => {
  let last;
  for (let i = 0; i < 11; i++) last = await fetch(base + '/api/permintaan', {method: 'POST', headers: {'Content-Type': 'application/json', 'X-Forwarded-For': '10.0.0.9'}, body: JSON.stringify({jenis: 'kontak'})});
  assert.equal(last.status, 429);
});
