/*
 * BAHASA SESUAI UMUR: Scam Call Simulator
 * ------------------------------------------------------------
 * Kalimat penipu TIDAK diubah (penipu sungguhan tidak menyesuaikan bahasanya).
 * Yang menyesuaikan umur pemain adalah semua penjelas:
 *   - penjelasan red flag, tip & petunjuk Pak Hudi, pesan Pak Farid, hasil telepon
 *   - pelajaran akhir tiap telepon (LESSONS, ditulis ulang per kelompok)
 *   - kamus istilah (GLOSSARY) yang muncul sekali per telepon saat istilahnya pertama dipakai
 * Kelompok:
 *   remaja  : di bawah 18 tahun  -> santai, contoh dekat (game, e-wallet), kamus singkat
 *   dewasa  : 18–50 / tidak diisi -> teks asli
 *   senior  : di atas 50 tahun   -> sapaan "Bapak/Ibu", kamus lebih lengkap, teks besar,
 *                                   suara lebih pelan, waktu berpikir lebih longgar
 */

export function ageGroup(age) {
  if (age === "<18") return "remaja";
  if (age === ">50") return "senior";
  return "dewasa";
}

/* Pengaturan permainan per kelompok */
export const AGE_SETTINGS = {
  remaja: { timerScale: 1, voiceRate: 1, reportTick: 2500, bigText: false },
  dewasa: { timerScale: 1, voiceRate: 1, reportTick: 2500, bigText: false },
  senior: { timerScale: 1.6, voiceRate: 0.85, reportTick: 3500, bigText: true }
};

/* Penjelasan singkat setelah pemain memilih umur (layar "Cara main") */
export const AGE_NOTE = {
  remaja: "Oke! Penjelasannya pakai bahasa santai, dan istilah susah (OTP, APK, dll.) dijelaskan otomatis.",
  dewasa: "",
  senior: "Baik, Bapak/Ibu. Penjelasan memakai bahasa yang lebih lengkap, istilah dijelaskan, tulisan diperbesar, dan waktu menjawab lebih longgar."
};

/* ---------- "kamu" -> "Bapak/Ibu" untuk senior ---------- */
// Kata berakhiran -mu yang BUKAN kata ganti (jangan diubah)
const NOT_PRONOUN = new Set(["ilmu", "jamu", "tamu", "temu", "bertemu", "ketemu", "menemu", "semu", "palsumu"]);
function toSenior(text) {
  return String(text)
    .replace(/\b([Kk])amu\b/g, "Bapak/Ibu")
    .replace(/\b([A-Za-z][A-Za-z.-]*?)-?mu\b/g, function (m, base) {
      if (NOT_PRONOUN.has(m.toLowerCase()) || base.length < 2) return m;
      return base + " Bapak/Ibu";
    });
}

/* Ubah teks penjelas sesuai kelompok umur */
export function adapt(text, group) {
  if (!text) return text;
  if (group === "senior") return toSenior(text);
  return text;
}

/* ---------- Kamus istilah ---------- */
// re: pola yang dicari di teks; def per kelompok (dewasa tidak menampilkan kamus)
export const GLOSSARY = [
  { term: "OTP", re: /\bOTP\b/i, def: {
    remaja: "kode rahasia sekali pakai dari SMS, kayak password darurat. Jangan kasih ke siapa pun!",
    senior: "6 angka yang dikirim bank lewat SMS. Kode ini seperti kunci rekening. Jangan disebutkan kepada siapa pun, termasuk yang mengaku petugas bank." } },
  { term: "PIN / CVV", re: /\b(PIN|CVV)\b/, def: {
    remaja: "PIN = angka rahasia ATM/m-banking, CVV = 3 angka di belakang kartu. Dua-duanya rahasia.",
    senior: "PIN adalah angka rahasia untuk ATM atau aplikasi bank. CVV adalah 3 angka di balik kartu debit/kredit. Keduanya tidak boleh diberitahukan." } },
  { term: ".APK", re: /\.?APK\b/i, def: {
    remaja: "file pemasang aplikasi Android. Kalau dikirim lewat chat, hampir pasti virus pencuri data.",
    senior: "file untuk memasang aplikasi di HP Android. Kalau dikirim lewat WhatsApp, isinya bisa program jahat yang membaca SMS dan menguras rekening." } },
  { term: "m-banking", re: /\bm-banking\b/i, def: {
    remaja: "aplikasi bank di HP buat cek saldo dan transfer.",
    senior: "aplikasi bank di HP untuk melihat saldo dan mengirim uang." } },
  { term: "AI / deepfake", re: /\b(AI|deepfake|kloning)\b/i, def: {
    remaja: "teknologi yang bisa meniru wajah dan suara orang. Video atau suara 'asli' belum tentu asli.",
    senior: "teknologi komputer yang bisa meniru wajah dan suara seseorang dengan sangat mirip. Suara anak atau video tokoh terkenal bisa dipalsukan." } },
  { term: "IASC", re: /\bIASC\b/, def: {
    remaja: "pusat laporan penipuan resmi OJK dan bank (iasc.ojk.go.id). Lapor di sini biar rekening penipu bisa diblokir.",
    senior: "Indonesia Anti-Scam Centre, tempat resmi melapor penipuan (iasc.ojk.go.id). Laporan cepat membantu memblokir rekening pelaku." } },
  { term: "Satgas PASTI / SIPASTI", re: /\b(Satgas PASTI|SIPASTI|sipasti)\b/i, def: {
    remaja: "tim resmi pemberantas pinjol dan investasi ilegal. Pengaduannya lewat sipasti.ojk.go.id.",
    senior: "satuan tugas pemerintah yang memberantas pinjaman dan investasi ilegal. Pengaduan dikirim lewat sipasti.ojk.go.id." } },
  { term: "Kontak OJK 157", re: /\b157\b/, def: {
    remaja: "nomor telepon resmi OJK. Bisa ditanya apakah sebuah pinjol atau investasi itu legal.",
    senior: "nomor telepon resmi Otoritas Jasa Keuangan. Bapak/Ibu bisa bertanya apakah sebuah perusahaan pinjaman atau investasi itu legal." } },
  { term: "Pinjol", re: /\bpinjol\b/i, def: {
    remaja: "pinjaman online lewat aplikasi. Yang ilegal sering menagih dengan ancaman.",
    senior: "pinjaman uang lewat aplikasi di HP. Yang ilegal sering menagih dengan ancaman dan menyebar data." } },
  { term: "Rekening penampungan", re: /rekening (penampungan|aman|pribadi)/i, def: {
    remaja: "rekening milik penipu (atau sewaan) buat menampung uang korban. 'Rekening aman' itu nggak pernah ada.",
    senior: "rekening milik pelaku atau rekening sewaan untuk menampung uang korban. Bank tidak pernah meminta nasabah memindahkan uang ke 'rekening aman'." } },
  { term: "Tautan / link", re: /\b(tautan|link)\b/i, def: {
    remaja: "alamat situs yang bisa diklik. Link palsu sering mirip aslinya, cek ejaannya.",
    senior: "tulisan alamat situs yang bisa diketuk. Tautan palsu sering dibuat mirip situs resmi, jadi jangan diketuk kalau dikirim orang tak dikenal." } },
  { term: "Marketplace", re: /\bmarketplace\b/i, def: {
    remaja: "aplikasi belanja online. Bayar selalu di dalam aplikasinya biar dilindungi.",
    senior: "aplikasi belanja online. Pembayaran di dalam aplikasi dilindungi; transfer langsung ke penjual tidak." } },
  { term: "Invoice", re: /\binvoice\b/i, def: {
    remaja: "surat tagihan dari penjual atau supplier.",
    senior: "surat tagihan pembayaran dari penjual atau pemasok." } },
  { term: "KUR", re: /\bKUR\b/, def: {
    remaja: "Kredit Usaha Rakyat, pinjaman modal usaha resmi lewat bank.",
    senior: "Kredit Usaha Rakyat, pinjaman modal usaha resmi dari pemerintah yang disalurkan lewat bank." } },
  { term: "DP / L/C", re: /\b(DP|L\/C)\b/, def: {
    remaja: "DP = uang muka. L/C = jaminan pembayaran dari bank untuk ekspor-impor.",
    senior: "DP adalah uang muka. L/C adalah jaminan pembayaran dari bank, biasa dipakai dalam jual beli antarnegara." } },
  { term: "Debt collector", re: /\b(debt collector|penagih)\b/i, def: {
    remaja: "orang yang menagih utang. Penagih resmi dilarang mengancam.",
    senior: "petugas penagih utang. Penagih resmi dilarang mengancam atau menyebarkan data peminjam." } },
  { term: "2L", re: /\b2L\b/, def: {
    remaja: "Legal (ada izin OJK?) dan Logis (untungnya masuk akal?). Kalau salah satu nggak, mundur.",
    senior: "Legal: apakah berizin OJK? Logis: apakah keuntungannya masuk akal? Kalau salah satu tidak, jangan ikut." } }
];

/* Kembalikan entri kamus yang muncul di teks dan belum pernah ditampilkan (seen = Set nama istilah) */
export function glossFor(text, group, seen) {
  if (group === "dewasa" || !text) return [];
  var out = [];
  GLOSSARY.forEach(function (g) {
    if (seen && seen.has(g.term)) return;
    if (g.re.test(text)) { out.push({ term: g.term, def: g.def[group] }); if (seen) seen.add(g.term); }
  });
  return out;
}

/* ---------- Pelajaran akhir per telepon, ditulis ulang per kelompok ---------- */
export const LESSONS = {
  bank: {
    remaja: [
      "Ada yang ngaku dari bank? Tutup aja, terus telepon balik lewat nomor di balik kartu atau aplikasi resmi.",
      "OTP, PIN, CVV, password: rahasia. Siapa pun yang minta, itu penipu.",
      "Kalau keceplosan, langsung bilang ke orang tua dan blokir lewat bank."
    ],
    senior: [
      "Kalau ada telepon mengaku dari bank, tutup dulu. Lalu telepon bank lewat nomor yang tertulis di balik kartu ATM Bapak/Ibu.",
      "Bank tidak pernah meminta kode OTP, PIN, atau 3 angka di balik kartu. Siapa pun yang meminta, itu penipu.",
      "Kalau sudah terlanjur, minta bantuan anak atau keluarga untuk memblokir rekening lewat bank, lalu lapor ke IASC."
    ]
  },
  kurir: {
    remaja: [
      "Foto nggak pernah berakhiran .apk. File .apk dari chat = jangan dibuka.",
      "Cek paket lewat aplikasi ekspedisi resmi, bukan dari file kiriman orang.",
      "Udah terlanjur dipasang? Matikan internet, hapus aplikasinya, kabari orang tua."
    ],
    senior: [
      "Jangan membuka file berakhiran .apk yang dikirim lewat WhatsApp, walaupun namanya 'foto resi' atau 'undangan'.",
      "Untuk mengecek paket, tanyakan langsung ke toko atau lewat aplikasi resmi jasa pengiriman.",
      "Kalau sudah terlanjur dibuka: matikan data internet HP, minta bantuan keluarga menghapus aplikasinya, lalu hubungi bank."
    ]
  },
  keluarga: {
    remaja: [
      "Bikin kata sandi rahasia keluarga buat situasi darurat.",
      "Ada yang ngaku saudara minta uang? Tutup, telepon balik ke nomor lamanya.",
      "Suara dan video bisa ditiru AI. Jangan percaya cuma karena suaranya mirip."
    ],
    senior: [
      "Sepakati satu kata rahasia dengan anak dan cucu, untuk dipakai saat benar-benar darurat.",
      "Kalau ada yang mengaku anak dan meminta uang dari nomor baru, tutup dulu. Telepon nomor lama anak Bapak/Ibu atau anggota keluarga lain.",
      "Suara di telepon bisa ditiru komputer sampai sangat mirip. Pastikan dulu sebelum mengirim uang."
    ]
  },
  investasi: {
    remaja: [
      "Ingat 2L: Legal (ada izin OJK?) dan Logis (untungnya masuk akal?).",
      "Untung pasti, besar, tanpa risiko = hampir pasti bodong.",
      "Cek dulu ke Kontak OJK 157 sebelum keluar uang, termasuk uang jajan."
    ],
    senior: [
      "Sebelum menanam uang, ingat 2L: Legal (berizin OJK?) dan Logis (keuntungannya masuk akal?).",
      "Investasi yang menjanjikan untung tetap dan besar tanpa risiko hampir pasti penipuan.",
      "Tanyakan dulu ke Kontak OJK 157, atau minta anak membantu mengecek, sebelum mentransfer."
    ]
  },
  pinjol: {
    remaja: [
      "Pinjol dari iklan atau SMS? Skip. Cek dulu izinnya di OJK.",
      "Diancam penagih? Simpan screenshot-nya, itu bukti buat lapor.",
      "Cerita ke orang tua atau orang dewasa yang kamu percaya, jangan dipendam sendiri."
    ],
    senior: [
      "Jangan meminjam lewat aplikasi dari iklan atau SMS. Tanyakan dulu ke Kontak OJK 157 apakah berizin.",
      "Kalau diancam, simpan buktinya (tangkapan layar, rekaman). Adukan lewat sipasti.ojk.go.id dan laporkan ke polisi.",
      "Beri tahu keluarga dan teman bahwa data Bapak/Ibu disalahgunakan, supaya mereka tidak ikut ditekan."
    ]
  },
  pemulihan: {
    remaja: [
      "Lembaga resmi nggak minta bayar buat balikin uang yang hilang.",
      "Cek status laporan cuma lewat situs resmi yang kamu cari sendiri.",
      "Akun yang ngaku IASC/OJK di medsos sering palsu. Cek centang dan alamatnya."
    ],
    senior: [
      "Satgas PASTI dan IASC tidak pernah meminta biaya untuk mengembalikan uang korban.",
      "Cek perkembangan laporan hanya lewat nomor atau situs resmi yang Bapak/Ibu cari sendiri, bukan yang menghubungi lebih dulu.",
      "Hati-hati dengan situs dan akun yang meniru IASC atau OJK. Kalau ragu, telepon 157."
    ]
  },
  deepfake: {
    remaja: [
      "Video tokoh terkenal bisa dibuat AI. Cek ke akun resminya, bukan link di iklan.",
      "Untung berlipat dalam sebulan itu nggak logis. Ingat 2L.",
      "Lihat iklan kayak gini? Report ke platformnya."
    ],
    senior: [
      "Wajah dan suara tokoh terkenal di video bisa dipalsukan komputer. Cek ke akun atau situs resmi tokoh tersebut.",
      "Keuntungan berlipat dalam sebulan tidak masuk akal. Ingat 2L: Legal dan Logis.",
      "Tanyakan penawaran investasi ke Kontak OJK 157 sebelum mengisi formulir atau mentransfer."
    ]
  },
  kerja: {
    remaja: [
      "Kerja beneran nggak pernah minta kamu setor uang atau top-up.",
      "Komisi kecil yang lancar di awal itu umpan. Jangan lanjut ke 'tugas premium'.",
      "Lowongan yang terlalu gampang dan cepat cuan? Tanya orang tua dulu."
    ],
    senior: [
      "Pekerjaan yang sungguhan tidak meminta pekerjanya menyetor uang, deposit, atau biaya apa pun.",
      "Bayaran kecil yang lancar di awal hanyalah umpan supaya Bapak/Ibu menyetor lebih besar.",
      "Cek perusahaannya lewat situs resmi, lalu laporkan nomor dan rekening pelaku ke IASC."
    ]
  },
  belanja: {
    remaja: [
      "Bayar selalu di dalam aplikasi marketplace. Jangan transfer ke rekening pribadi.",
      "Diskon gila-gilaan di luar aplikasi = tanda bahaya, bukan rezeki.",
      "Jangan klik link pembayaran dari chat. Cek alamat situsnya."
    ],
    senior: [
      "Saat belanja online, bayar hanya di dalam aplikasi toko resmi. Jangan transfer ke rekening pribadi penjual.",
      "Harga yang jauh lebih murah dari biasanya adalah tanda bahaya.",
      "Jangan mengetuk tautan pembayaran yang dikirim lewat WhatsApp. Kalau ragu, tanyakan ke keluarga."
    ]
  },
  supplier: {
    remaja: [
      "Rekening supplier tiba-tiba ganti? Konfirmasi lewat kontak lama, bukan nomor yang ngabarin.",
      "Nama pemilik rekening harus sama dengan nama perusahaan di invoice.",
      "Transfer besar ke rekening baru harus disetujui dua orang."
    ],
    senior: [
      "Kalau pemasok mengabarkan ganti nomor rekening, pastikan dulu lewat nomor telepon lama yang sudah Bapak/Ibu kenal.",
      "Nama pemilik rekening harus sama dengan nama perusahaan di surat tagihan.",
      "Biasakan: transfer besar ke rekening baru harus disetujui dua orang di usaha Bapak/Ibu."
    ]
  },
  "po-palsu": {
    remaja: [
      "Pembeli asli nggak minta penjual bayar biaya registrasi atau pajak duluan.",
      "Cek email, alamat, dan jejak perusahaan pembelinya.",
      "Pakai DP atau pembayaran bertahap. Jangan kirim uang buat nerima uang."
    ],
    senior: [
      "Pembeli sungguhan tidak meminta penjual membayar biaya pendaftaran, sertifikat, atau pajak lebih dulu.",
      "Periksa alamat email, alamat kantor, dan rekam jejak perusahaan pembeli. Tanyakan ke asosiasi atau dinas terkait.",
      "Minta uang muka (DP) atau pembayaran bertahap. Jangan pernah mengirim uang untuk bisa menerima uang."
    ]
  },
  "modal-kilat": {
    remaja: [
      "Pinjaman resmi nggak minta biaya di depan dan nggak pernah minta OTP.",
      "Cek dulu legalitas pemberi pinjaman ke Kontak OJK 157.",
      "Penawaran pinjaman ilegal bisa diadukan lewat sipasti.ojk.go.id."
    ],
    senior: [
      "Pinjaman modal yang sah tidak meminta biaya di muka dan tidak pernah meminta kode OTP.",
      "Tanyakan ke Kontak OJK 157 atau bank penyalur KUR Bapak/Ibu sebelum memberikan data usaha.",
      "Adukan penawaran pinjaman ilegal lewat sipasti.ojk.go.id, bisa dibantu anak atau pegawai."
    ]
  }
};

export function lessonsFor(scenario, group) {
  var L = LESSONS[scenario.id];
  return (L && L[group]) || scenario.lesson;
}
