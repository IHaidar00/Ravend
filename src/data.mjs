// RAVEND facts. Every price and legal statement on the site comes from this file.
// Sources: RAVEND price list 2026 (Instagram @ravend.legal, 8 slides) and the sourced SCRIPT.md files of the RAVEND videos.
// Ported verbatim from the v5 build; only "kamu" became "Anda".

export const BRAND = {
  name: 'RAVEND',
  tagline: 'Jasa legal & administrasi bisnis',
  priceYear: '2026',
  wa: [{num: '6281325732195', label: '0813-2573-2195'}, {num: '6287825555503', label: '0878-2555-5503'}],
  ig: {handle: '@ravend.legal', url: 'https://www.instagram.com/ravend.legal/'},
  email: 'ravend.legal@gmail.com',
};

export const CATS = [
  {id: 'basic', t: 'NIB & NPWP'},
  {id: 'pendirian', t: 'Pendirian usaha', inc: ['Cek nama + akta', 'Pengesahan Kementerian Hukum', 'NPWP badan dan NIB'], note: 'Akta dibuat bersama notaris partner. Biaya pihak ketiga dikonfirmasi terlebih dahulu.'},
  {id: 'produk', t: 'Sertifikasi produk'},
  {id: 'perusahaan', t: 'Perubahan perusahaan'},
  {id: 'proyek', t: 'Perizinan proyek', note: 'Retribusi dan biaya tenaga ahli terpisah.'},
];

// p = price exactly as on the slide; f = slide says "mulai dari"; u = unit
export const S = [
  {id: 'nib', c: 'basic', page: 'nib-npwp.html', n: 'NIB', d: 'Nomor Induk Berusaha, identitas pelaku usaha yang terbit lewat OSS.', p: 'Rp300.000', f: 1},
  {id: 'npwp-pribadi', c: 'basic', page: 'nib-npwp.html', n: 'NPWP Pribadi', d: 'Nomor Pokok Wajib Pajak untuk orang pribadi.', p: 'Rp300.000'},
  {id: 'npwp-badan', c: 'basic', page: 'nib-npwp.html', n: 'NPWP Badan', d: 'Nomor Pokok Wajib Pajak untuk badan usaha.', p: 'Rp250.000'},
  {id: 'paket-nib-npwp', c: 'basic', page: 'nib-npwp.html', n: 'Paket NIB + NPWP', d: 'NIB dan NPWP diurus sekaligus dalam satu paket.', p: 'Rp500.000', tag: 'Paket'},
  {id: 'cv', c: 'pendirian', page: 'pendirian-cv.html', n: 'CV', d: 'Pendirian persekutuan komanditer (CV).', p: 'Rp2,5 juta', f: 1},
  {id: 'pt-perorangan', c: 'pendirian', page: 'pt-perorangan.html', n: 'PT Perorangan', d: 'PT yang didirikan oleh satu orang, untuk usaha mikro dan kecil.', p: 'Rp1,4 juta', f: 1},
  {id: 'pt', c: 'pendirian', page: 'pendirian-pt.html', n: 'PT', d: 'Pendirian perseroan terbatas.', p: 'Rp4,5 juta', f: 1},
  {id: 'halal', c: 'produk', page: 'sertifikasi-produk.html', n: 'Sertifikat Halal', d: 'Pendampingan pengurusan sertifikat halal produk.', p: 'Rp500.000', f: 1, u: 'per produk'},
  {id: 'bpom', c: 'produk', page: 'sertifikasi-produk.html', n: 'Izin Edar BPOM', d: 'Pendampingan pengurusan nomor izin edar BPOM.', p: 'Rp500.000', f: 1, u: 'per produk'},
  {id: 'spp-irt', c: 'produk', page: 'sertifikasi-produk.html', n: 'SPP-IRT', d: 'Izin produksi pangan olahan industri rumah tangga.', p: 'Rp350.000', f: 1, u: 'per produk'},
  {id: 'kbli', c: 'perusahaan', page: 'perubahan-perusahaan.html', n: 'Perubahan KBLI', d: 'Menambah atau mengubah kode bidang usaha (KBLI) perusahaan.', p: 'Rp3,9 juta', f: 1},
  {id: 'data-perusahaan', c: 'perusahaan', page: 'perubahan-perusahaan.html', n: 'Perubahan data perusahaan', d: 'Pembaruan data perusahaan yang sudah terdaftar.', p: 'Rp2,5 juta', f: 1},
  {id: 'perubahan-lain', c: 'perusahaan', page: 'perubahan-perusahaan.html', n: 'Perubahan lainnya', d: 'Perubahan lain pada dokumen perusahaan.', p: 'Rp2,5 juta', f: 1},
  {id: 'rups', c: 'perusahaan', page: 'perubahan-perusahaan.html', n: 'RUPS Tahunan PT', d: 'Rapat Umum Pemegang Saham tahunan untuk PT.', p: 'Rp1,75 juta', f: 1},
  {id: 'pbg', c: 'proyek', page: 'perizinan-proyek.html', n: 'PBG', d: 'Persetujuan Bangunan Gedung.'},
  {id: 'slf', c: 'proyek', page: 'perizinan-proyek.html', n: 'SLF', d: 'Sertifikat Laik Fungsi bangunan.'},
  {id: 'ukl-upl', c: 'proyek', page: 'perizinan-proyek.html', n: 'UKL-UPL', d: 'Dokumen pengelolaan dan pemantauan lingkungan.'},
  {id: 'andalalin', c: 'proyek', page: 'perizinan-proyek.html', n: 'Andalalin', d: 'Analisis dampak lalu lintas.'},
];

// Service families = service pages. "from" is the lowest price on the page, as on the slides.
export const PAGES = [
  {file: 'nib-npwp.html', nav: 'NIB & NPWP', group: 'mulai', from: 'Rp250.000', line: 'Identitas usaha lewat OSS dan nomor pajak, pribadi atau badan.', icon: 'id'},
  {file: 'pt-perorangan.html', nav: 'PT Perorangan', group: 'mulai', from: 'Rp1,4 juta', line: 'PT yang didirikan satu orang, untuk usaha mikro dan kecil.', icon: 'user'},
  {file: 'pendirian-cv.html', nav: 'Pendirian CV', group: 'mulai', from: 'Rp2,5 juta', line: 'Usaha bersama partner, akta bersama notaris partner.', icon: 'users'},
  {file: 'pendirian-pt.html', nav: 'Pendirian PT', group: 'mulai', from: 'Rp4,5 juta', line: 'Badan hukum untuk bisnis yang tumbuh bersama investor.', icon: 'building'},
  {file: 'sertifikasi-produk.html', nav: 'Sertifikasi produk', group: 'jalan', from: 'Rp350.000', unit: 'per produk', line: 'Sertifikat Halal, izin edar BPOM, dan SPP-IRT.', icon: 'badge'},
  {file: 'perubahan-perusahaan.html', nav: 'Perubahan perusahaan', group: 'jalan', from: 'Rp1,75 juta', line: 'Perubahan KBLI, data perusahaan, dan RUPS tahunan PT.', icon: 'edit'},
  {file: 'perizinan-proyek.html', nav: 'Perizinan proyek', group: 'jalan', from: null, line: 'PBG, SLF, UKL-UPL, dan Andalalin untuk proyek bangunan.', icon: 'crane'},
];

export const STEPS = [
  ['Konsultasi', 'Ceritakan jenis usaha dan izin yang Anda butuhkan lewat WhatsApp atau DM Instagram.'],
  ['Kirim dokumen', 'Kirim dokumen sesuai daftar kebutuhan yang kami berikan.'],
  ['Proses pengurusan', 'Kami mengurus pengajuannya ke instansi terkait, termasuk bersama notaris partner untuk akta.'],
  ['Dokumen selesai', 'Dokumen yang sudah terbit kami serahkan kepada Anda.'],
];

export const DELIVER_PENDIRIAN = [
  ['Cek nama usaha', 'Nama yang Anda pilih dicek ketersediaannya lebih dulu.'],
  ['Akta pendirian', 'Disusun bersama notaris partner.'],
  ['Pengesahan Kementerian Hukum', 'Badan usaha disahkan dan terdaftar di Kementerian Hukum.'],
  ['NPWP badan', 'Nomor pajak atas nama badan usaha.'],
  ['NIB', 'Nomor Induk Berusaha dari sistem OSS.'],
];

export const DOCS_PENDIRIAN = {
  pendiri: ['Identitas (KTP) setiap pendiri', 'Susunan pengurus dan pembagian modal'],
  usaha: ['Beberapa pilihan nama usaha', 'Alamat kedudukan usaha', 'Bidang usaha (KBLI) yang akan dijalankan'],
  note: 'Gambaran umum. Daftar lengkap untuk kasus Anda kami kirim saat konsultasi.',
};

export const DOCS_NIB = [
  ['Identitas', 'NIK sesuai e-KTP.'],
  ['Kontak aktif', 'Email dan nomor HP aktif untuk verifikasi.'],
  ['Data usaha', 'Nama usaha, alamat lokasi usaha, dan perkiraan modal.'],
  ['Bidang usaha', 'KBLI yang sesuai dengan kegiatan usaha Anda.'],
];

// Comparison of business forms. Order: PT Perorangan, CV, PT.
export const FORMS = [
  {file: 'pt-perorangan.html', n: 'PT Perorangan', from: 'Rp1,4 juta'},
  {file: 'pendirian-cv.html', n: 'CV', from: 'Rp2,5 juta'},
  {file: 'pendirian-pt.html', n: 'PT', from: 'Rp4,5 juta'},
];
export const COMPARE = [
  ['Pendiri', 'Satu orang WNI, untuk usaha mikro dan kecil', 'Dua orang atau lebih: sekutu aktif dan sekutu pasif', 'Minimal dua orang pendiri'],
  ['Status hukum', 'Badan hukum', 'Bukan badan hukum', 'Badan hukum'],
  ['Tanggung jawab', 'Terbatas sebesar saham, seperti PT', 'Sekutu aktif menanggung sampai harta pribadi; sekutu pasif sebatas modalnya', 'Pemegang saham terbatas sebesar sahamnya'],
  ['Pendirian di RAVEND', 'Akta bersama notaris partner, didaftarkan ke Kementerian Hukum', 'Akta bersama notaris partner', 'Akta bersama notaris partner, disahkan lewat sistem AHU'],
  ['PPh final 0,5%', 'Bisa, tanpa batas waktu (PP 20/2026)', 'Tidak untuk CV baru (PP 20/2026)', 'Tidak untuk PT baru (PP 20/2026)'],
  ['Cocok untuk', 'Usaha mikro dan kecil yang dipegang sendiri', 'Usaha bersama partner dengan peran yang jelas', 'Bisnis yang ingin tumbuh bersama investor; wajib untuk penanaman modal asing'],
];
export const COMPARE_AFTER = 'PT Perorangan wajib diubah menjadi PT biasa jika pemegang sahamnya lebih dari satu atau usahanya tidak lagi memenuhi kriteria mikro dan kecil. Informasi pajak di atas bersifat umum, bukan saran pajak.';

export const UMK = {
  rows: [
    ['Mikro', 'sampai Rp1 miliar', 'sampai Rp2 miliar'],
    ['Kecil', 'lebih dari Rp1 miliar sampai Rp5 miliar', 'lebih dari Rp2 miliar sampai Rp15 miliar'],
    ['Menengah', 'lebih dari Rp5 miliar sampai Rp10 miliar', 'lebih dari Rp15 miliar sampai Rp50 miliar'],
  ],
  src: 'Kriteria menurut PP 7/2021, berdasarkan modal usaha (tidak termasuk tanah dan bangunan tempat usaha) atau hasil penjualan tahunan.',
};

export const RISK = [
  ['Risiko rendah', 'NIB', 'Cukup NIB untuk mulai berusaha.'],
  ['Menengah rendah', 'NIB + Sertifikat Standar', 'Sertifikat standar berupa pernyataan mandiri.'],
  ['Menengah tinggi', 'NIB + Sertifikat Standar', 'Sertifikat standar diverifikasi oleh instansi berwenang.'],
  ['Risiko tinggi', 'NIB + Izin', 'Perlu izin dari instansi berwenang.'],
];
export const RISK_SRC = 'Perizinan berusaha berbasis risiko menurut PP 5/2021, dilanjutkan PP 28/2025.';

export const FAQ_BIAYA_PIHAK3 = ['Apakah harganya sudah termasuk biaya notaris dan pihak ketiga?', 'Akta dibuat bersama notaris partner. Biaya pihak ketiga dikonfirmasi terlebih dahulu, sebelum proses dimulai.'];

// Prices that may appear in body text besides the service prices (legal thresholds quoted from the sources).
export const FACT_AMOUNTS = ['Rp0', 'Rp100.000', 'Rp1.000.000', 'Rp4,8 miliar', 'Rp500 juta', 'Rp50 juta', 'Rp1 miliar', 'Rp2 miliar', 'Rp5 miliar', 'Rp15 miliar', 'Rp10 miliar', 'Rp50 miliar'];

// "Rp2,5 juta" -> 2500000, "Rp300.000" -> 300000
export const toNumber = p => {
  if (!p) return null;
  const s = p.replace(/^Rp\s?/, '');
  if (/juta/.test(s)) return Math.round(parseFloat(s.replace(/\s*juta/, '').replace(',', '.')) * 1e6);
  return parseInt(s.replace(/\./g, ''), 10);
};
