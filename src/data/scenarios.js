/*
 * SKENARIO: Scam Call Simulator
 * ------------------------------------------------------------
 * Struktur:
 *   beats: { id: { lines: [...], choices: [...], timer?: detik } }
 *   line : { t: "teks", from?: "caller" | "system", flag?: "penjelasan red flag" }
 *          -> baris ber-`flag` bisa ditandai pemain sebagai 🚩
 *   choice: { t: "teks", next: "beatId" | "WIN" | "LOSE", note?: "umpan balik singkat" }
 * Semua nama, nomor, dan merek di sini fiktif.
 */
export const SCENARIOS = [
  {
    id: "bank",
    char: "rina",
    title: "Telepon dari \"CS Bank\"",
    modus: "Fake call · minta OTP",
    context: "Siang hari, kamu sedang bekerja. Nomor berawalan 021 menelepon.",
    stake: 12000000,
    start: "a",
    beats: {
      a: {
        lines: [
          { t: "Selamat siang, benar dengan pemilik rekening? Saya Rina dari Call Center Bank." },
          { t: "Kami mendeteksi transaksi mencurigakan Rp7.850.000 dari rekening Anda barusan.", flag: "Menakut-nakuti dengan transaksi palsu supaya kamu panik dan tidak berpikir jernih." },
          { t: "Kalau tidak dikonfirmasi dalam 10 menit, rekening Anda akan diblokir permanen.", flag: "Tenggat waktu sempit adalah taktik urgensi. Bank asli tidak memaksamu memutuskan di telepon." }
        ],
        choices: [
          { t: "Aduh, iya Mbak, saya harus gimana?", next: "b" },
          { t: "Saya tutup dulu. Nanti saya telepon nomor resmi di balik kartu saya.", next: "WIN" },
          { t: "Coba sebutkan dulu data saya yang Mbak punya.", next: "b", note: "Penipu sering sudah punya data bocor (nama, nomor). Itu tidak membuktikan apa-apa." }
        ]
      },
      b: {
        timer: 15,
        lines: [
          { t: "Baik, untuk pembatalan, sistem akan mengirim kode verifikasi ke HP Anda." },
          { from: "system", t: "💬 SMS: 482915 adalah kode OTP Anda. JANGAN BERIKAN kode ini kepada siapa pun, termasuk petugas bank." },
          { t: "Mohon bacakan 6 digit kodenya ya, supaya transaksinya bisa kami batalkan.", flag: "Bank TIDAK PERNAH meminta OTP. OTP adalah kunci terakhir rekeningmu." },
          { t: "Tenang, yang dilarang itu ke orang lain. Ke petugas resmi seperti saya boleh.", flag: "Kontradiksi: SMS-nya jelas bilang termasuk petugas bank. Penipu memelintir aturan." }
        ],
        choices: [
          { t: "Kodenya 4-8-2-9-1-5.", next: "LOSE" },
          { t: "Bank nggak pernah minta OTP. Saya tutup.", next: "WIN" },
          { t: "Sebentar, saya cek dulu di aplikasi bank saya.", next: "c" }
        ]
      },
      c: {
        timer: 12,
        lines: [
          { t: "Jangan buka aplikasi, nanti terdeteksi login ganda dan saldo Anda terkunci!", flag: "Melarangmu mengecek sendiri adalah tanda pasti penipuan." },
          { t: "Atau begini saja: pindahkan dulu saldo Anda ke rekening penampungan aman kami.", flag: "\"Rekening aman\" tidak pernah ada. Itu rekening pelaku atau rekening sewaan." }
        ],
        choices: [
          { t: "Oke, kirim nomor rekening amannya.", next: "LOSE" },
          { t: "Saya tutup, lalu hubungi bank lewat aplikasi resmi.", next: "WIN" }
        ]
      }
    },
    win: "Kamu memutus kendali penipu. Bank asli tidak akan marah kalau kamu menelepon balik lewat nomor resmi.",
    lose: "Dengan OTP atau transfer ke \"rekening aman\", pelaku langsung mengosongkan rekeningmu dalam hitungan menit.",
    lesson: [
      "Tutup telepon, lalu hubungi bank lewat nomor di balik kartu atau aplikasi resminya.",
      "OTP, PIN, CVV, dan password tidak untuk siapa pun, termasuk \"petugas\".",
      "Kalau sudah terlanjur: blokir lewat bank, lalu lapor ke IASC secepatnya."
    ]
  },

  {
    id: "kurir",
    char: "bayu",
    title: "\"Kurir\" kirim foto resi",
    modus: "File .APK berbahaya",
    context: "Kamu memang sering belanja online. Nomor tak dikenal menelepon.",
    stake: 8500000,
    start: "a",
    beats: {
      a: {
        lines: [
          { t: "Halo Kak, saya kurir. Paket atas nama Kakak alamatnya kurang lengkap nih." },
          { t: "Saya kirim foto resinya lewat WA ya Kak, tolong dicek." },
          { from: "system", t: "📎 WhatsApp: FOTO_RESI_PAKET.apk (2,1 MB)", flag: "Foto tidak pernah berformat .APK. File itu aplikasi yang bisa mencuri SMS dan OTP." }
        ],
        choices: [
          { t: "Buka filenya.", next: "b" },
          { t: "Saya lagi nggak nunggu paket. Nomor resinya berapa? Saya cek di aplikasi resmi.", next: "c" },
          { t: "Hapus file, blokir & laporkan nomornya.", next: "WIN" }
        ]
      },
      b: {
        timer: 12,
        lines: [
          { from: "system", t: "⚙️ \"Resi Viewer\" meminta izin: Baca & kirim SMS · Tampil di atas aplikasi lain · Layanan Aksesibilitas", flag: "Izin baca SMS dan Aksesibilitas membuat pelaku bisa membaca OTP dan mengendalikan HP-mu." },
          { t: "Udah kebuka Kak? Klik izinkan aja semua, biar fotonya muncul.", flag: "Mendorongmu mengabaikan peringatan keamanan." }
        ],
        choices: [
          { t: "Izinkan semua.", next: "LOSE" },
          { t: "Batalkan, hapus aplikasinya, matikan data, lalu hubungi bank.", next: "WIN", note: "Langkah darurat yang tepat. Tetap cek mutasi rekening dan ganti password m-banking." }
        ]
      },
      c: {
        lines: [
          { t: "Waduh Kak, sistemnya beda. Udah buka aja filenya, cepet, saya masih banyak antaran!", flag: "Mendesak dan menolak verifikasi. Kurir asli bisa menyebutkan nomor resi." }
        ],
        choices: [
          { t: "Ya udah deh, saya buka.", next: "b" },
          { t: "Nggak. Saya blokir nomor ini.", next: "WIN" }
        ]
      }
    },
    win: "File berbahaya tidak sempat terpasang. Itu langkah terpenting.",
    lose: "Aplikasi jahat membaca semua SMS OTP-mu. Pelaku masuk ke m-banking dan menguras saldo saat kamu tidur.",
    lesson: [
      "Jangan pernah memasang file .APK dari chat, apa pun namanya (resi, undangan, tagihan, surat tilang).",
      "Cek paket hanya lewat aplikasi atau situs resmi ekspedisi.",
      "Terlanjur memasang? Matikan internet, hapus aplikasinya, hubungi bank, lalu lapor."
    ]
  },

  {
    id: "keluarga",
    char: "dimas",
    title: "\"Bu, ini Dimas…\"",
    modus: "Darurat keluarga · suara AI",
    context: "Malam hari. Nomor baru menelepon. Suaranya sangat mirip anakmu, Dimas.",
    stake: 5000000,
    start: "a",
    beats: {
      a: {
        timer: 15,
        lines: [
          { t: "Bu… Bu, ini Dimas. HP-ku jatuh, ini pinjam nomor teman.", flag: "Nomor baru + alasan HP rusak adalah pembuka klasik penipuan berkedok keluarga." },
          { t: "Aku nabrak motor orang, Bu. Orangnya minta ganti rugi sekarang, kalau nggak, aku dilaporin polisi.", flag: "Situasi darurat emosional dibuat supaya kamu tidak berpikir jernih." },
          { t: "Tolong transfer Rp5 juta ke rekening bapaknya ya Bu. Jangan bilang Ayah dulu.", flag: "\"Jangan bilang siapa-siapa\" berarti kamu sengaja diisolasi. Rekeningnya pun atas nama orang lain." }
        ],
        choices: [
          { t: "Ya Allah, iya Nak, Ibu transfer sekarang.", next: "LOSE" },
          { t: "Dimas, siapa nama kucing kita waktu kecil?", next: "b" },
          { t: "Ibu tutup dulu, Ibu telepon nomor lamamu dan Ayah.", next: "WIN" }
        ]
      },
      b: {
        timer: 10,
        lines: [
          { t: "Aduh Bu, aku lagi panik, nggak kepikiran! Pokoknya cepet ya Bu, orangnya udah marah…", flag: "Menghindari pertanyaan verifikasi. Suara bisa ditiru AI, tapi kenangan pribadi tidak." }
        ],
        choices: [
          { t: "Ya sudah, Ibu kirim.", next: "LOSE" },
          { t: "Ibu tutup, telepon nomor lamamu dan keluarga dulu.", next: "WIN" }
        ]
      }
    },
    win: "Kamu menelepon balik nomor lama Dimas. Ternyata dia sedang di kamar kos, baik-baik saja.",
    lose: "Uang masuk ke rekening penampungan. Suara \"Dimas\" itu hasil kloning AI dari video media sosialnya.",
    lesson: [
      "Sepakati kata sandi keluarga untuk situasi darurat.",
      "Tutup telepon, lalu hubungi langsung orangnya atau anggota keluarga lain.",
      "Suara dan video bisa dipalsukan AI. Verifikasi lewat jalur yang kamu kenal."
    ]
  },

  {
    id: "investasi",
    packs: ["usaha"],
    char: "kevin",
    title: "Kelas VIP \"Cuan Pasti\"",
    modus: "Investasi bodong",
    context: "Kamu dimasukkan ke grup WA \"Cuan Bareng 💎\" tanpa diminta. Lalu adminnya menelepon.",
    stake: 2000000,
    start: "a",
    beats: {
      a: {
        lines: [
          { t: "Halo Kak, saya Coach Kevin dari Cuan Bareng. Selamat, Kakak terpilih ikut kelas VIP!" },
          { t: "Member kami profit 10% per minggu. Dijamin, tanpa risiko.", flag: "Untung pasti dan tanpa risiko itu tidak LOGIS. Investasi sungguhan selalu punya risiko." },
          { t: "Slot VIP tinggal 3 orang hari ini, Kak.", flag: "Kelangkaan palsu (scarcity) supaya kamu buru-buru." }
        ],
        choices: [
          { t: "Wah menarik, caranya gimana?", next: "b" },
          { t: "Perusahaannya terdaftar di OJK? Saya cek dulu.", next: "c" },
          { t: "Nggak tertarik. Saya keluar grup & laporkan.", next: "WIN" }
        ]
      },
      b: {
        lines: [
          { t: "Gampang Kak, transfer modal awal Rp2 juta ke rekening admin. Nih, bukti profit member lain.", flag: "Transfer ke rekening pribadi \"admin\", bukan ke perusahaan berizin. Tangkapan layar profit gampang dipalsukan." },
          { t: "Ajak 2 teman, Kakak dapat bonus 20%!", flag: "Bonus dari merekrut orang adalah ciri skema Ponzi atau piramida." }
        ],
        choices: [
          { t: "Oke, saya transfer.", next: "LOSE" },
          { t: "Saya cek legalitasnya dulu.", next: "c" }
        ]
      },
      c: {
        lines: [
          { t: "Ah, OJK itu ribet Kak. Kami pakai izin luar negeri, lebih bebas.", flag: "Tidak berizin OJK berarti tidak LEGAL menawarkan investasi di Indonesia." }
        ],
        choices: [
          { t: "Ya sudah, yang penting cuan.", next: "LOSE" },
          { t: "Kalau begitu saya tolak, dan saya laporkan.", next: "WIN" }
        ]
      }
    },
    win: "Kamu menerapkan 2L: Legal dan Logis. Grupnya ternyata sudah masuk daftar investasi ilegal.",
    lose: "Minggu pertama \"profit\" masuk supaya kamu menambah modal. Minggu ketiga grupnya hilang bersama uangmu.",
    lesson: [
      "2L: Legal (berizin OJK?) dan Logis (imbal hasil masuk akal?).",
      "Hasil tetap dan besar tanpa risiko berarti hampir pasti bodong.",
      "Cek legalitas lewat Kontak OJK 157 sebelum menaruh uang."
    ]
  },

  {
    id: "pinjol",
    packs: ["usaha"],
    char: "bang_rudi",
    title: "Teror Debt Collector",
    modus: "Pinjol ilegal",
    context: "Dua minggu lalu kamu pinjam Rp1 juta di aplikasi \"DanaKilat99\" dari iklan. Yang cair cuma Rp700 ribu.",
    stake: 1900000,
    start: "a",
    beats: {
      a: {
        timer: 15,
        lines: [
          { t: "Heh, ini dari DanaKilat99. Pinjaman lo udah jatuh tempo. Total tagihan Rp1,9 juta!", flag: "Potongan di awal plus bunga dan denda yang tidak wajar. Pinjol berizin wajib patuh batas bunga dan biaya." },
          { t: "Bayar hari ini. Kalau nggak, foto KTP lo gue sebar ke semua kontak, gue bilang lo maling.", flag: "Ancaman menyebar data dan intimidasi itu dilarang. Ini ciri khas pinjol ilegal." }
        ],
        choices: [
          { t: "Iya Bang, saya pinjam di aplikasi lain dulu buat bayar.", next: "LOSE", note: "Gali lubang tutup lubang membuat utang ilegal makin besar." },
          { t: "Saya akan cek legalitas aplikasinya dan melaporkan ancaman ini.", next: "b" }
        ]
      },
      b: {
        lines: [
          { t: "Lapor aja sono, nggak ngaruh! Transfer ke rekening pribadi gue aja biar cepet beres.", flag: "Pembayaran ke rekening pribadi penagih, bukan rekening resmi perusahaan." }
        ],
        choices: [
          { t: "Transfer ke rekening Abang.", next: "LOSE" },
          { t: "Simpan bukti ancaman, cek di 157, lapor ke Satgas PASTI & polisi, kabari kontak.", next: "WIN" }
        ]
      }
    },
    win: "Kamu tidak membayar ke rekening pribadi penagih dan sudah menyimpan bukti ancaman. Aplikasinya ternyata tidak berizin OJK.",
    lose: "Setelah transfer, tagihan baru muncul lagi. Data kontakmu tetap disalahgunakan.",
    lesson: [
      "Sebelum meminjam, cek apakah pinjolnya berizin OJK. Jangan pakai pinjol dari iklan atau SMS.",
      "Simpan bukti ancaman. Adukan pinjolnya ke Satgas PASTI lewat sipasti.ojk.go.id, dan laporkan ancamannya ke polisi.",
      "Kabari keluarga dan teman bahwa datamu disalahgunakan, supaya mereka tidak ikut ditekan."
    ]
  },

  {
    id: "pemulihan",
    char: "pak_hendra",
    title: "\"Dana Anda bisa kembali\"",
    modus: "Penipuan pemulihan dana",
    context: "Bulan lalu kamu tertipu belanja online Rp3 juta dan sudah melapor. Hari ini ada yang menelepon soal laporanmu.",
    stake: 450000,
    start: "a",
    beats: {
      a: {
        lines: [
          { t: "Selamat pagi, saya Hendra dari Tim Pemulihan Dana. Laporan penipuan Anda sudah kami proses.", flag: "Penipu bisa tahu kamu pernah melapor (dari data bocor atau grup korban). Itu tidak membuktikan dia petugas." },
          { t: "Kabar baik, dana Rp3 juta Anda berhasil kami tarik dari rekening pelaku." },
          { t: "Untuk pencairan, ada biaya administrasi dan pajak Rp450 ribu. Transfer ke rekening atas nama saya.", flag: "Lembaga resmi tidak memungut biaya untuk mengembalikan dana korban, apalagi ke rekening pribadi." }
        ],
        choices: [
          { t: "Alhamdulillah, saya transfer biayanya.", next: "LOSE" },
          { t: "Saya akan cek langsung lewat kanal resmi IASC / 157.", next: "b" },
          { t: "Kirimkan foto kartu identitas petugas Bapak.", next: "c" }
        ]
      },
      b: {
        timer: 12,
        lines: [
          { t: "Kalau lewat 157 antre lama. Hari ini batas terakhir, lewat dari itu dana dikembalikan ke negara.", flag: "Tenggat palsu yang menjauhkanmu dari kanal resmi." }
        ],
        choices: [
          { t: "Waduh, ya sudah saya transfer.", next: "LOSE" },
          { t: "Tidak apa-apa. Saya tutup dan verifikasi lewat 157.", next: "WIN" }
        ]
      },
      c: {
        lines: [
          { from: "system", t: "📷 WhatsApp: foto kartu petugas lengkap dengan logo dan stempel, terlihat rapi.", flag: "Kartu identitas dan surat berlogo mudah dipalsukan. Foto ID bukan bukti." }
        ],
        choices: [
          { t: "Oke, saya percaya. Saya transfer.", next: "LOSE" },
          { t: "Saya tetap verifikasi lewat 157.", next: "WIN" }
        ]
      }
    },
    win: "Kamu tidak tertipu dua kali. Kanal resmi menjelaskan bahwa proses pengembalian dana tidak memungut biaya.",
    lose: "Ini penipuan kedua. Korban yang sedang berharap uangnya kembali adalah sasaran empuk.",
    lesson: [
      "Satgas PASTI / IASC tidak meminta biaya untuk memulihkan dana.",
      "Cek status laporan hanya lewat kanal resmi yang kamu cari sendiri.",
      "Waspadai situs dan akun yang meniru IASC atau OJK."
    ]
  },

  /* ---- Modus 2026 ---- */
  {
    id: "deepfake",
    packs: ["usaha"],
    char: "sinta",
    title: "Iklan video \"Dr. Ratna\"",
    modus: "Deepfake tokoh publik · investasi",
    context: "Kemarin kamu menonton iklan video seorang ekonom terkenal yang menawarkan \"program investasi negara\", lalu mengisi formulirnya. Hari ini ada yang menelepon.",
    stake: 10000000,
    start: "a",
    beats: {
      a: {
        lines: [
          { t: "Selamat siang, saya Sinta, asisten pribadi Ibu Dr. Ratna. Terima kasih sudah mendaftar dari video beliau." },
          { t: "Program ini didukung pemerintah. Modal Rp10 juta jadi Rp30 juta dalam sebulan, Ibu Ratna sendiri yang menjamin.", flag: "Uang berlipat tiga dalam sebulan itu tidak logis. Nama tokoh terkenal dipakai supaya kamu langsung percaya." },
          { t: "Kuotanya hanya untuk 100 pendaftar pertama hari ini.", flag: "Kelangkaan palsu supaya kamu tidak sempat mengecek." }
        ],
        choices: [
          { t: "Kalau Bu Ratna yang bilang, pasti aman. Caranya?", next: "b" },
          { t: "Videonya asli? Saya cek dulu di akun resmi Bu Ratna.", next: "c" },
          { t: "Saya tidak tertarik. Terima kasih.", next: "WIN" }
        ]
      },
      b: {
        timer: 15,
        lines: [
          { t: "Silakan transfer ke rekening penampungan program atas nama PT Sejahtera Bersama Nusantara.", flag: "Program sungguhan tidak menghimpun dana lewat rekening perusahaan yang tidak kamu kenal. Tanyakan legalitasnya ke 157." },
          { from: "system", t: "📹 WhatsApp: video \"Dr. Ratna\" berkata \"Saya jamin uang Anda aman.\" Gerak bibirnya sedikit tidak pas dengan suaranya.", flag: "Gerak bibir yang tidak sinkron dan ekspresi kaku adalah tanda video deepfake buatan AI." }
        ],
        choices: [
          { t: "Oke, saya transfer Rp10 juta sekarang.", next: "LOSE" },
          { t: "Saya cek dulu legalitas PT itu ke Kontak OJK 157.", next: "c" }
        ]
      },
      c: {
        lines: [
          { t: "Tidak usah dicek, Kak. Akun resmi beliau sering diretas, makanya program ini lewat kami saja.", flag: "Melarangmu mengecek ke sumber resmi. Justru akun dan situs resmi adalah tempat paling aman untuk verifikasi." }
        ],
        choices: [
          { t: "Ya sudah, saya transfer.", next: "LOSE" },
          { t: "Kalau tidak boleh dicek, saya tolak. Iklannya saya laporkan.", next: "WIN" }
        ]
      }
    },
    win: "Kamu mengecek ke sumber resmi. Ternyata sang ekonom sudah lama mengumumkan bahwa video itu palsu.",
    lose: "Wajah dan suara di video itu buatan AI. Setelah uang masuk, nomor dan iklannya lenyap.",
    lesson: [
      "Tokoh terkenal di video bisa dipalsukan AI. Cek ke akun atau situs resminya, bukan lewat tautan di iklan.",
      "Ingat 2L: berizin OJK dan imbal hasil yang masuk akal. Untung berlipat dalam sebulan itu tidak logis.",
      "Laporkan iklannya ke platform, dan tanyakan legalitas penawarannya ke Kontak OJK 157."
    ]
  },

  {
    id: "kerja",
    char: "tari",
    title: "Kerja paruh waktu, komisi harian",
    modus: "Lowongan kerja palsu · task scam",
    context: "Kamu sedang mencari kerja sampingan. Nomor tak dikenal menghubungimu lewat panggilan WhatsApp.",
    stake: 3500000,
    start: "a",
    beats: {
      a: {
        lines: [
          { t: "Halo Kak, saya Tari dari tim rekrutmen. Ada kerja paruh waktu: cukup like video, komisinya Rp50 ribu per tugas." },
          { t: "Coba 3 tugas dulu ya. Nah, komisinya sudah saya kirim ke rekening Kakak." },
          { from: "system", t: "💬 Notifikasi bank: dana masuk Rp150.000", flag: "Komisi kecil dibayar lancar di awal untuk membangun kepercayaan. Ini pola khas task scam." }
        ],
        choices: [
          { t: "Wah, beneran cair! Lanjut, Kak.", next: "b" },
          { t: "Perusahaannya apa? Ada situs resmi dan kontrak kerjanya?", next: "c" },
          { t: "Tidak, terima kasih. Nomornya saya blokir.", next: "WIN" }
        ]
      },
      b: {
        timer: 15,
        lines: [
          { t: "Sekarang naik ke tugas premium. Deposit Rp500 ribu dulu, nanti kembali plus komisi 30%.", flag: "Pekerjaan sungguhan tidak pernah meminta pekerjanya menyetor uang." },
          { t: "Aduh, sistem bilang tugas Kakak belum lengkap. Tambah Rp3 juta supaya dana sebelumnya bisa ditarik.", flag: "Dana \"tersangkut\" yang baru bisa ditarik kalau setor lagi: jebakan yang terus membesar." }
        ],
        choices: [
          { t: "Ya sudah, saya tambah supaya uang saya bisa keluar.", next: "LOSE" },
          { t: "Saya berhenti. Bukti chat saya simpan dan saya laporkan.", next: "WIN" }
        ]
      },
      c: {
        lines: [
          { t: "Kakak terlalu banyak tanya. Ini kerja santai, tidak perlu kontrak. Mau cuan atau tidak?", flag: "Tidak ada perusahaan, tidak ada kontrak, tapi ada janji cuan. Perekrut resmi meminta CV, bukan uang." }
        ],
        choices: [
          { t: "Oke deh, lanjut tugasnya.", next: "b" },
          { t: "Tanpa perusahaan dan kontrak yang jelas, saya tidak ikut.", next: "WIN" }
        ]
      }
    },
    win: "Kamu berhenti sebelum diminta setor. Rp150 ribu tadi hanyalah umpan supaya korban menyetor jutaan.",
    lose: "Setiap kali kamu setor, muncul \"tugas\" baru yang menahan uangmu. Akhirnya akun dan grupnya hilang.",
    lesson: [
      "Kerja sungguhan tidak meminta deposit, top-up, atau biaya apa pun dari pekerja.",
      "Komisi kecil yang lancar di awal adalah umpan. Jangan naik ke \"tugas premium\".",
      "Cek perusahaannya lewat situs resmi, lalu laporkan nomor dan rekening pelaku ke IASC."
    ]
  },

  {
    id: "belanja",
    char: "yoga",
    title: "Diskon 70% di luar aplikasi",
    modus: "Penipuan transaksi belanja",
    context: "Kamu menanyakan HP incaranmu di sebuah marketplace. Tak lama, \"admin toko\" menelepon lewat WhatsApp.",
    stake: 4200000,
    start: "a",
    beats: {
      a: {
        lines: [
          { t: "Halo Kak, saya Yoga, admin tokonya. HP yang Kakak lihat sedang flash sale khusus: Rp4,2 juta dari Rp14 juta.", flag: "Diskon yang jauh di bawah harga pasaran adalah umpan paling umum penipuan belanja." },
          { t: "Tapi kalau lewat aplikasi kena potongan admin. Transfer langsung ke rekening saya saja, lebih murah.", flag: "Mengajak bertransaksi di luar aplikasi. Di luar aplikasi, uangmu tidak dilindungi sistem marketplace." }
        ],
        choices: [
          { t: "Oke, kirim nomor rekeningnya.", next: "b" },
          { t: "Saya checkout lewat aplikasi saja.", next: "c" },
          { t: "Tidak jadi, Kak.", next: "WIN" }
        ]
      },
      b: {
        timer: 12,
        lines: [
          { from: "system", t: "📷 WhatsApp: foto KTP \"pemilik toko\" dan tangkapan layar testimoni pembeli lain", flag: "Foto KTP dan testimoni gampang dicuri atau dipalsukan. Itu bukan jaminan." },
          { t: "Stoknya tinggal satu, Kak. Ada pembeli lain yang sudah antre. Transfer dalam 5 menit ya.", flag: "Desakan waktu supaya kamu tidak sempat berpikir." }
        ],
        choices: [
          { t: "Saya transfer sekarang.", next: "LOSE" },
          { t: "Saya beli lewat aplikasi, atau tidak sama sekali.", next: "WIN" }
        ]
      },
      c: {
        lines: [
          { t: "Kalau lewat aplikasi harganya beda, Kak. Saya kirim link pembayaran khusus saja ya." },
          { from: "system", t: "🔗 WhatsApp: bayar-promo-tokoku.xyz/checkout", flag: "Tautan pembayaran di luar aplikasi resmi bisa berupa situs phishing yang mencuri data kartu atau akunmu." }
        ],
        choices: [
          { t: "Buka tautannya dan bayar.", next: "LOSE" },
          { t: "Tidak. Saya hanya bayar di dalam aplikasi.", next: "WIN" }
        ]
      }
    },
    win: "Kamu tetap bertransaksi di dalam aplikasi. Belakangan, toko itu ternyata sudah banyak dilaporkan pembeli.",
    lose: "Uang terkirim ke rekening pribadi. Nomor \"admin\" langsung memblokirmu, dan barangnya tidak pernah dikirim.",
    lesson: [
      "Selalu bayar di dalam aplikasi marketplace resmi. Jangan transfer ke rekening pribadi penjual.",
      "Harga jauh di bawah pasaran adalah tanda bahaya, bukan rezeki.",
      "Jangan buka tautan pembayaran yang dikirim lewat chat. Periksa alamat situsnya."
    ]
  },

  /* ---- Paket pengusaha & UMKM (dipakai halaman HIPMI Malang, ?pack=usaha) ---- */
  {
    id: "supplier",
    packs: ["usaha"],
    char: "dewi",
    title: "\"Rekening supplier ganti\"",
    modus: "Invoice & rekening palsu",
    context: "Kamu punya usaha kuliner. Tagihan bahan baku bulan ini Rp38 juta, jatuh tempo besok. Nomor yang mengaku bagian keuangan supplier-mu menelepon.",
    stake: 38000000,
    start: "a",
    beats: {
      a: {
        lines: [
          { t: "Selamat siang Pak/Bu, saya Dewi dari bagian keuangan. Mau mengingatkan tagihan bahan baku jatuh tempo besok ya." },
          { t: "Oh iya, rekening perusahaan kami sedang audit, jadi pembayaran bulan ini ke rekening baru. Invoice revisinya saya kirim sekarang.", flag: "Perubahan rekening mendadak lewat telepon atau chat adalah ciri penipuan invoice. Supplier asli mengumumkannya resmi dan bisa diverifikasi." },
          { from: "system", t: "📎 WhatsApp: INVOICE_REVISI_NOV.pdf, rekening tujuan atas nama pribadi \"D. Pratiwi\"", flag: "Rekening tujuan atas nama pribadi, bukan nama perusahaan supplier." }
        ],
        choices: [
          { t: "Baik, saya transfer ke rekening baru.", next: "b" },
          { t: "Saya konfirmasi dulu ke kontak supplier yang biasa saya hubungi.", next: "c" },
          { t: "Kirim surat resmi pergantian rekening, saya cek dulu.", next: "c" }
        ]
      },
      b: {
        timer: 15,
        lines: [
          { t: "Mohon hari ini ya Pak/Bu. Kalau telat, pengiriman bahan minggu depan terpaksa kami tahan.", flag: "Ancaman menahan pengiriman supaya kamu tidak sempat mengecek." },
          { t: "Tidak perlu telepon kantor, staf di sana belum tahu soal rekening baru ini.", flag: "Melarang verifikasi ke kontak lama. Justru itu langkah paling aman." }
        ],
        choices: [
          { t: "Oke, saya transfer Rp38 juta sekarang.", next: "LOSE" },
          { t: "Saya tetap telepon kontak supplier yang lama dulu.", next: "c" }
        ]
      },
      c: {
        lines: [
          { from: "system", t: "📞 Kamu menelepon nomor supplier yang tersimpan sejak lama. \"Kami tidak pernah ganti rekening, Pak/Bu. Itu bukan staf kami.\"" },
          { t: "Halo? Pak/Bu? Jadi bagaimana, transfernya hari ini kan?", flag: "Pelaku terus mendesak meski kamu sedang memverifikasi." }
        ],
        choices: [
          { t: "Saya tidak akan transfer. Nomor ini saya laporkan.", next: "WIN" },
          { t: "Mungkin staf kantornya yang salah info. Saya transfer saja.", next: "LOSE" }
        ]
      }
    },
    win: "Kamu memverifikasi lewat kontak lama. Tagihan dibayar ke rekening resmi supplier, dan nomor penipu dilaporkan.",
    lose: "Rp38 juta masuk ke rekening penampungan. Supplier asli tetap menagih, jadi kamu rugi dua kali.",
    lesson: [
      "Setiap perubahan rekening supplier wajib diverifikasi lewat kontak lama, bukan nomor yang mengabarkan perubahan.",
      "Rekening tujuan harus atas nama perusahaan yang sama dengan di kontrak dan invoice.",
      "Terapkan aturan internal: transfer besar ke rekening baru butuh persetujuan dua orang."
    ]
  },

  {
    id: "po-palsu",
    packs: ["usaha"],
    char: "arman",
    title: "PO besar dari \"perusahaan asing\"",
    modus: "Purchase order & kontrak fiktif",
    context: "Usaha kerajinanmu baru viral di media sosial. Seseorang yang mengaku procurement perusahaan luar negeri menelepon.",
    stake: 12500000,
    start: "a",
    beats: {
      a: {
        lines: [
          { t: "Good afternoon. Saya Arman, procurement dari perusahaan distributor di Singapura. Kami mau order 5.000 unit produk Anda." },
          { t: "Nilai kontraknya Rp1,2 miliar. Purchase order resmi sudah saya kirim ke email Anda.", flag: "Order sangat besar dari pembeli yang belum pernah berinteraksi adalah umpan klasik PO palsu." },
          { t: "Sebelum kontrak diproses, Anda perlu daftar sebagai vendor resmi kami. Biaya registrasi dan sertifikasinya Rp12,5 juta.", flag: "Pembeli sungguhan tidak meminta penjual membayar untuk bisa dibayar." }
        ],
        choices: [
          { t: "Wah, peluang besar! Saya bayar biaya registrasinya.", next: "b" },
          { t: "Boleh saya cek dulu perusahaan dan alamat email Bapak?", next: "c" },
          { t: "Kami tidak membayar biaya apa pun untuk menerima pesanan.", next: "WIN" }
        ]
      },
      b: {
        timer: 15,
        lines: [
          { t: "Transfer ke rekening agen kami di Jakarta ya, supaya cepat. Slot vendor tutup hari ini.", flag: "Rekening agen pribadi dan tenggat hari ini: dua red flag sekaligus." }
        ],
        choices: [
          { t: "Oke, saya transfer Rp12,5 juta.", next: "LOSE" },
          { t: "Tunggu, saya mau verifikasi perusahaannya dulu.", next: "c" }
        ]
      },
      c: {
        lines: [
          { from: "system", t: "📧 Email PO dikirim dari alamat gratisan (procurement.globalmitra@gmail…), bukan domain perusahaan. Nomor kontrak di PDF tidak bisa dicek di mana pun.", flag: "PO dari email gratisan dan dokumen yang tidak bisa diverifikasi adalah tanda dokumen palsu." },
          { t: "Kalau Anda ragu, kami tawarkan ke pengrajin lain saja. Banyak yang antre.", flag: "Ancaman kehilangan kesempatan supaya kamu tergesa-gesa." }
        ],
        choices: [
          { t: "Silakan. Saya tidak membayar biaya vendor.", next: "WIN" },
          { t: "Jangan, saya bayar sekarang.", next: "LOSE" }
        ]
      }
    },
    win: "Kamu menolak membayar biaya vendor. Belakangan, beberapa pelaku usaha di grup komunitasmu melaporkan pembeli yang sama.",
    lose: "Biaya \"registrasi\" terkirim. Setelah itu muncul biaya sertifikasi dan pajak ekspor, sementara pesanannya tidak pernah ada.",
    lesson: [
      "Pembeli sungguhan tidak meminta biaya registrasi, sertifikasi, atau pajak di muka dari penjual.",
      "Cek domain email, alamat, dan jejak perusahaan pembeli. Untuk ekspor, tanyakan ke asosiasi atau dinas terkait.",
      "Gunakan pembayaran bertahap seperti DP atau L/C. Jangan kirim uang untuk menerima uang."
    ]
  },

  {
    id: "modal-kilat",
    packs: ["usaha"],
    char: "sari",
    title: "Modal kilat & \"bantu lunasi cicilan\"",
    modus: "Pinjaman modal ilegal",
    context: "Kamu sedang mencari tambahan modal untuk stok akhir tahun dan masih punya cicilan KUR. Nomor tak dikenal menelepon.",
    stake: 3000000,
    start: "a",
    beats: {
      a: {
        lines: [
          { t: "Halo Kak, saya Sari, konsultan pembiayaan UMKM. Usaha Kakak lolos program modal Rp200 juta, bunga 0,5%, tanpa agunan." , flag: "\"Lolos\" padahal kamu tidak pernah mengajukan. Bunga sangat rendah tanpa agunan juga tidak logis." },
          { t: "Sekalian cicilan KUR Kakak bisa kami lunasi dulu, nanti digabung di pinjaman baru.", flag: "Tawaran \"bantu lunasi cicilan\" adalah modus yang mengincar pelaku UMKM yang punya kredit." }
        ],
        choices: [
          { t: "Wah, kebetulan butuh. Prosesnya bagaimana?", next: "b" },
          { t: "Lembaganya apa? Terdaftar di OJK?", next: "c" },
          { t: "Saya urus pembiayaan langsung ke bank saya saja.", next: "WIN" }
        ]
      },
      b: {
        timer: 15,
        lines: [
          { t: "Cukup bayar biaya administrasi dan asuransi Rp3 juta, dana cair 1 jam.", flag: "Pembiayaan resmi memotong biaya dari dana yang cair, bukan meminta transfer di muka." },
          { t: "Nanti ada kode verifikasi masuk dari bank Kakak, tolong dibacakan ya untuk proses pelunasan.", flag: "Meminta kode OTP berarti pelaku ingin mengambil alih rekening atau akun kreditmu." }
        ],
        choices: [
          { t: "Saya transfer biaya admin dan bacakan kodenya.", next: "LOSE" },
          { t: "Tidak. Saya cek dulu lembaganya ke OJK.", next: "c" }
        ]
      },
      c: {
        lines: [
          { t: "Kami belum terdaftar, Kak, masih proses izin. Tapi dananya aman kok, banyak UMKM sudah cair.", flag: "Tidak berizin OJK berarti ilegal. Testimoni \"banyak yang sudah cair\" tidak bisa diverifikasi." }
        ],
        choices: [
          { t: "Kalau belum berizin, saya tolak. Nomor ini saya adukan.", next: "WIN" },
          { t: "Ya sudah, yang penting cepat cair.", next: "LOSE" }
        ]
      }
    },
    win: "Kamu menolak dan mengurus tambahan modal lewat bank penyalur KUR-mu. Nomornya kamu adukan lewat SIPASTI.",
    lose: "Biaya admin hilang, dan dengan kode OTP itu pelaku masuk ke akun bank usahamu.",
    lesson: [
      "Pembiayaan usaha yang sah tidak meminta biaya di muka dan tidak pernah meminta kode OTP.",
      "Cek legalitas pemberi pinjaman ke Kontak OJK 157 sebelum memberikan data usaha.",
      "Adukan penawar pinjaman ilegal lewat sipasti.ojk.go.id."
    ]
  }
];
