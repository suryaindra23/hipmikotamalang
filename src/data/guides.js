/*
 * DIALOG PEMANDU: Pak Hudiyanto & Pak Farid
 * ------------------------------------------------------------
 * Semua kalimat yang diucapkan kedua pemandu di game dikumpulkan di sini
 * supaya mudah direview dan disetujui sebelum publikasi.
 * (Tip singkat Pak Hudi setelah pilihan tertentu ada di field `note` pada scenarios.js.)
 */
export const GUIDES = {
  /* Tombol "Tanya Pak Hudi": petunjuk per tahap telepon, tidak membocorkan jawaban */
  hints: {
    bank: {
      a: "Coba pikir: kalau benar dari bank, apa ruginya kamu telepon balik lewat nomor di kartumu sendiri?",
      b: "Baca lagi SMS yang baru masuk, pelan-pelan. Siapa saja yang tidak boleh tahu kode itu?",
      c: "Kenapa dia melarangmu mengecek aplikasi bankmu sendiri?"
    },
    kurir: {
      a: "Lihat akhiran nama filenya. Sejak kapan foto berakhiran .apk?",
      b: "Aplikasi untuk melihat foto, kenapa butuh izin membaca SMS?",
      c: "Kurir asli bisa menyebut nomor resi. Dia bisa?"
    },
    keluarga: {
      a: "Suara bisa ditiru. Apa yang hanya diketahui Dimas yang asli?",
      b: "Dia menghindar dari pertanyaanmu. Nomor lama Dimas masih bisa kamu hubungi, kan?"
    },
    investasi: {
      a: "Ingat 2L: Legal dan Logis. Untung pasti tanpa risiko, logis tidak?",
      b: "Uangnya ditransfer ke rekening siapa? Perusahaan, atau orang pribadi?",
      c: "Kalau tidak berizin OJK, siapa yang melindungi uangmu kalau ada masalah?"
    },
    pinjol: {
      a: "Penagih resmi tidak boleh mengancam menyebar data. Dan jangan gali lubang tutup lubang.",
      b: "Simpan buktinya. Ancaman seperti ini justru bisa kamu laporkan."
    },
    pemulihan: {
      a: "Pernah dengar lembaga resmi yang minta dibayar dulu supaya uangmu kembali?",
      b: "Kenapa dia tidak mau kamu mengecek lewat 157?",
      c: "Foto kartu identitas gampang dipalsukan. Cara cek yang pasti apa?"
    },
    deepfake: {
      a: "Wajah terkenal di video belum tentu asli. Untung tiga kali lipat dalam sebulan, logis tidak?",
      b: "Perhatikan videonya baik-baik. Bibir dan suaranya pas, tidak? Lalu, rekening itu milik siapa?",
      c: "Orang jujur tidak keberatan kamu mengecek. Kenapa dia keberatan?"
    },
    kerja: {
      a: "Siapa yang untung kalau kamu percaya karena komisi kecil sudah cair?",
      b: "Pernah dengar pekerjaan yang pekerjanya justru harus membayar?",
      c: "Perusahaan sungguhan punya nama, situs, dan kontrak. Dia punya?"
    },
    belanja: {
      a: "Kenapa penjual ingin transaksinya keluar dari aplikasi yang melindungimu?",
      b: "Foto KTP dan testimoni, bisa dipalsukan tidak? Lalu kenapa harus 5 menit?",
      c: "Lihat alamat tautannya. Itu aplikasi resmi marketplace-mu?"
    },
    supplier: {
      a: "Rekening tujuannya atas nama siapa? Sama dengan nama perusahaan di kontrak?",
      b: "Kenapa dia tidak mau kamu menelepon kantornya sendiri?",
      c: "Supplier yang asli sudah menjawab. Masih perlu ragu?"
    },
    "po-palsu": {
      a: "Pernah dengar pembeli yang justru minta penjual membayar dulu?",
      b: "Rekening agen pribadi, dan harus hari ini. Itu wajar untuk perusahaan besar?",
      c: "Perusahaan besar memakai email gratisan? Coba pikir lagi."
    },
    "modal-kilat": {
      a: "Kamu tidak pernah mengajukan, tapi sudah \"lolos\". Masuk akal?",
      b: "Kode dari bankmu itu untuk siapa? Lalu biaya di muka itu wajar?",
      c: "Belum berizin OJK. Siapa yang melindungimu kalau ada masalah?"
    }
  },
  hintFallback: "Tarik napas dulu. Penipu ingin kamu cepat. Kamu boleh pelan.",

  /* Sapaan Pak Farid di layar Riwayat panggilan, berdasarkan tahap progres
     (dipilih otomatis dari jumlah telepon selesai dibanding total skenario) */
  hub: {
    start: "Selamat datang. Pilih telepon mana pun, urutannya bebas.",
    first: "Bagus, sudah mulai. Perhatikan: penelepon tadi berusaha membuatmu terburu-buru.",
    early: "Polanya mulai kelihatan, kan? Bikin panik, lalu minta transfer.",
    half: "Sudah setengah jalan. Telepon yang tersisa taktiknya makin halus.",
    late: "Jangan lengah. Rasa percaya diri juga bisa dimanfaatkan penipu.",
    last: "Tinggal satu lagi. Yang terakhir sering paling mengecoh.",
    done: "Semua selesai. Buka rapormu, lalu ulangi telepon yang tadi membuatmu tertipu.",
    anyLose: "Ada telepon yang membuatmu tertipu. Tidak apa-apa, ketuk kartunya untuk mencoba lagi."
  },

  /* Saran Pak Farid di layar pembahasan saat pemain tertipu */
  services: {
    text: "Di dunia nyata, korban penipuan sering butuh lebih dari sekadar lapor. Ada pendampingan hukum dan psikolog yang bisa membantu.",
    link: "Lihat layanan pendampingan"
  },

  /* Mini-game "Simulasi Lapor" bersama Pak Farid (muncul saat pemain tertipu) */
  report: {
    intro: "Uangmu sudah terkirim. Jangan panik, jangan malu. Ini yang paling menentukan: susun langkah daruratnya dengan urutan yang benar.",
    steps: [
      { t: "Hubungi bank lewat nomor resmi, minta rekening diblokir", ok: "Betul. Bank bisa menahan transaksi lebih cepat dari siapa pun." },
      { t: "Kumpulkan bukti transfer, nomor pelaku, dan tangkapan layar chat", ok: "Tepat. Laporan yang lengkap mempercepat pemblokiran." },
      { t: "Lapor ke IASC lewat iasc.ojk.go.id atau Kontak OJK 157", ok: "Sempurna. Sekarang rekening pelaku bisa ditelusuri dan diblokir." }
    ],
    traps: [
      { t: "Bayar \"tim pemulihan dana\" yang menghubungi supaya cepat beres", no: "Itu penipuan kedua. Lembaga resmi tidak memungut biaya." },
      { t: "Tunggu besok, siapa tahu pelaku berubah pikiran", no: "Setiap jam berharga. Dana bisa sudah pindah berlapis-lapis." },
      { t: "Hapus semua chat dengan pelaku supaya tidak kepikiran", no: "Jangan dihapus. Chat itu bukti penting untuk laporanmu." }
    ],
    wrongOrder: "Langkah itu benar, tapi belum saatnya. Mana yang harus didahulukan?",
    timeout: "Golden time habis. Di dunia nyata, peluang dana kembali jadi jauh lebih kecil. Ingat urutannya untuk lain kali.",
    done: "Kamu menyelesaikan laporan dalam {jam} jam. Makin cepat, makin besar peluang dana masih bisa diblokir.",
    doneButton: "Lanjut ke pembahasan"
  }
};
