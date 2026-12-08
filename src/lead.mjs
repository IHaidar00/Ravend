// Validation and message composition for order/contact requests. Shared by src/server.mjs and the tests.
import {S, BRAND} from './data.mjs';

const IDS = new Set(S.map(s => s.id));
const KINDS = new Set(['daftar-harga', 'kontak', 'pilih-bentuk-usaha']);
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

// "0812-3456-789" / "+62 812..." / "62812..." -> "62812..."; returns '' when it does not look like an Indonesian mobile number.
export const normPhone = v => {
  let d = String(v ?? '').replace(/\D/g, '');
  if (d.startsWith('0')) d = '62' + d.slice(1);
  else if (d.startsWith('8')) d = '62' + d;
  return /^628\d{7,12}$/.test(d) ? d : '';
};

// Returns {ok:true, value} or {ok:false, error}. Unknown fields are dropped.
export const validate = body => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return {ok: false, error: 'body harus berupa objek JSON'};
  if (body.website) return {ok: false, error: 'spam'}; // honeypot field, never shown to people
  const jenis = clean(body.jenis, 40);
  if (!KINDS.has(jenis)) return {ok: false, error: 'jenis tidak dikenal'};
  const layanan = Array.isArray(body.layanan) ? body.layanan.slice(0, 20).map(x => ({id: clean(x && x.id, 40), jumlah: Math.max(1, Math.min(50, parseInt(x && x.jumlah, 10) || 1))})).filter(x => IDS.has(x.id)) : [];
  const value = {
    jenis,
    nama: clean(body.nama, 60),
    wa: normPhone(body.wa),
    layanan,
    pesan: clean(body.pesan, 800),
    jawaban: clean(body.jawaban, 300),
    hasil: clean(body.hasil, 60),
    halaman: clean(body.halaman, 60).replace(/[^a-z0-9.\-]/gi, ''),
  };
  if (jenis === 'daftar-harga' && !layanan.length) return {ok: false, error: 'pilih minimal satu layanan'};
  return {ok: true, value};
};

export const compose = v => {
  const lines = ['Halo RAVEND,'];
  if (v.nama) lines.push(`saya ${v.nama}.`);
  if (v.layanan.length) {
    lines.push('saya mau pesan:');
    v.layanan.forEach((x, i) => { const s = S.find(z => z.id === x.id); lines.push(`${i + 1}. ${s.n}${s.u ? ` (${x.jumlah} produk)` : ''} — ${s.p ? (s.f ? 'mulai ' : '') + s.p : 'sesuai kebutuhan'}`); });
  } else if (v.hasil) lines.push(`saya sedang memilih bentuk usaha. Jawaban: ${v.jawaban}. Hasil di website: ${v.hasil}.`);
  else lines.push('saya mau konsultasi.');
  if (v.pesan) lines.push(v.pesan);
  return lines.join('\n');
};

export const waLink = (text, num = BRAND.wa[0].num) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
