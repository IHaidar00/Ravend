# Website RAVEND (v9)

Situs statis 14 halaman untuk RAVEND, jasa legal & administrasi bisnis. Tampilan v9 "kertas & cap": gambar, simbol dan bentuk dibuat sendiri untuk RAVEND (bukan stok), palet dari Adobe Color, font Fraunces + Bricolage Grotesque dengan aturan pemakaian. Semua halaman dibuat dari satu generator Node tanpa dependensi. Semua tombol pesan berakhir di WhatsApp (`wa.me`). Tombol dan formulir tetap jalan walau JavaScript mati; hanya kuis "Pilih bentuk usaha" yang butuh JavaScript (tanpa JS, pengunjung tetap melihat tabel perbandingannya).

Pratinjau: https://claude.ai/artifact/JkrvFdVrJxYwPumQoiaWmp (privat, hanya pemilik akun).

## Isi folder

| Path | Isi |
|---|---|
| `src/data.mjs` | **Satu-satunya sumber fakta**: harga, layanan, nomor WA, IG, email, tabel perbandingan, FAQ. Ubah harga di sini saja. |
| `src/ui.mjs` | Komponen HTML kecil (ikon SVG, tombol WA, daftar centang, FAQ). |
| `src/build.mjs` | Menyusun semua halaman, meta SEO, JSON-LD, `_headers`, dan (jika ada domain) `sitemap.xml` + `robots.txt`. |
| `assets/style.css` | Semua gaya. Diberi versi otomatis (`style.css?v=…`) tiap build. Font serif diatur di satu variabel `--serif`. Warna dari palet Adobe Color (aturan Complementary, dasar navy maskot `#28386C`), sumbernya tertulis di komentar atas file. |
| `assets/site.js` | Sumber JavaScript. **Tidak dipanggil sebagai file**; isinya ditanam ke setiap halaman saat build. |
| `src/art.mjs` | Semua gambar RAVEND (gagak, adegan hero, gambar layanan dan langkah), SVG tulisan tangan. |
| `assets/fonts/` | Font Fraunces dan Bricolage Grotesque (lisensi OFL, lihat LICENSE.txt). |
| `assets/hero.jpg` | Foto lama; tidak dipakai di halaman, hanya gambar Open Graph bila ada domain. |
| `src/server.mjs`, `src/lead.mjs` | Server opsional: menyajikan situs + menerima salinan permintaan (`POST /api/permintaan`). |
| `scripts/check_site.mjs` | Pemeriksa: judul/deskripsi, satu H1, alt gambar, link internal, format link WA, dan setiap angka "Rp" harus ada di data. |
| `test/` | 9 tes (validasi permintaan, header keamanan, URL bersih, rate limit). |
| `DESIGN.md` | Spesifikasi desain v9 (palet, aturan font, bentuk, gambar, fitur). |
| `research/` | Catatan studi 105 situs perusahaan (23 dengan kontrol dicoba, 6 dipelajari lintas halaman, 66 di-scroll penuh, 10 sebagian) dan progres. |

File `*.html` dan `_headers` di root adalah **hasil build**. Jangan diedit langsung; ubah `src/` lalu build ulang.

## Perintah

Butuh Node 18 atau lebih baru.

```bash
npm run build
```

```bash
npm run check
```

```bash
npm test
```

```bash
PORT=8765 npm run serve
```

Lalu buka http://localhost:8765.

## Mengubah harga atau kontak

1. Edit `src/data.mjs` (objek `S` untuk layanan dan harga, `BRAND` untuk WA/IG/email).
2. `npm run build`, lalu `npm run check`. Pemeriksa akan gagal jika ada angka "Rp" di halaman yang tidak ada di data.

## Variabel saat build

| Variabel | Efek |
|---|---|
| `RAVEND_SITE_URL=https://domainanda.id` | Menambahkan `canonical`, `og:url`, `og:image`, `sitemap.xml`, `robots.txt`. Tanpa ini, semuanya dilewati (supaya tidak ada URL palsu). |
| `RAVEND_LEAD_API=/api/permintaan` | Saat pengunjung menekan tombol kirim, salinan permintaan juga dikirim ke server. Teks privasi dan formulir ikut berubah. Harus **satu domain** dengan situs, karena CSP hanya mengizinkan `connect-src 'self'`. |

Contoh build untuk produksi:

```bash
RAVEND_SITE_URL=https://domainanda.id npm run build
```

## Hosting

**Pilihan A: hosting statis (paling sederhana).** Unggah folder ini tanpa `src/`, `test/`, `research/`, `scripts/`. Cloudflare Pages dan Netlify membaca `_headers` otomatis (CSP, HSTS, nosniff, dll.). Hosting lain: salin header dari `_headers` ke konfigurasi server.

**Pilihan B: server Node bawaan.** `npm run serve` di VPS di belakang HTTPS (misalnya Caddy atau Nginx). Server sudah mengirim header keamanan, URL tanpa `.html`, halaman 404, dan endpoint permintaan dengan batas 10 permintaan per 10 menit per IP. Permintaan disimpan di `data/permintaan.jsonl` (ubah dengan `LEADS_FILE`).

## Yang belum aktif

- Belum ada domain, jadi `canonical` dan `sitemap.xml` belum dibuat.
- Endpoint permintaan belum di-deploy. Tanpa itu, situs hanya menyusun pesan WhatsApp di perangkat pengunjung dan tidak menyimpan apa pun.
- Belum ada analitik atau pelacak (disengaja; halaman privasi menyatakan demikian).
- Font sudah di-host sendiri (Fraunces, Bricolage Grotesque). Tampilan di HP Android sungguhan belum dicek langsung.
- Di pratinjau artifact, header keamanan dari `_headers` tidak berlaku; itu hanya berlaku di hosting sungguhan.
