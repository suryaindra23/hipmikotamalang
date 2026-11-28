/*
 * ISI PROFIL HIPMI KOTA MALANG
 * Diambil dari konsep homepage HIPMI Kota Malang (hipmi-kota-malang-ui).
 * Konsep itu menandai agenda, direktori, dan berita sebagai KONTEN CONTOH:
 * ganti dengan data resmi sebelum dipublikasikan. Field `sample: true`
 * menampilkan label "contoh" di halaman.
 */

export const STEPS = [
  { t: "Berjejaring", d: "Kenali pengusaha dan peluang lintas bidang usaha." },
  { t: "Belajar", d: "Perkuat kemampuan dari pengalaman dan wawasan bersama." },
  { t: "Berkolaborasi", d: "Temukan titik temu untuk membangun usaha yang lebih kuat." }
];

export const FOCUS = [
  { k: "Jejaring", t: "Lintas industri", d: "Temukan koneksi yang relevan." },
  { k: "Kompetensi", t: "Belajar bersama", d: "Perkuat kemampuan berusaha." },
  { k: "Kolaborasi", t: "Peluang usaha", d: "Bangun kemitraan yang berarti." },
  { k: "Kontribusi", t: "Untuk Kota Malang", d: "Tumbuhkan dampak ekonomi lokal." }
];

export const PROGRAMS = [
  { tag: "01 / NETWORK", t: "Business Forum", d: "Diskusi dengan pelaku usaha tentang tantangan, tren, dan peluang bisnis.", img: "/assets/hipmi/pengurus.webp" },
  { tag: "02 / LEARN", t: "HIPMI Academy", d: "Pengembangan kemampuan di bidang pemasaran, keuangan, dan kepemimpinan.", img: "/assets/hipmi/forum.jpg" },
  { tag: "03 / COLLABORATE", t: "Business Matching", d: "Pertemuan terarah untuk menemukan mitra, pemasok, dan kolaborasi usaha.", img: "/assets/hipmi/pengurus.webp" },
  { tag: "04 / GROW", t: "UMKM Naik Kelas", d: "Pendampingan untuk memperkuat operasional dan memperluas jangkauan usaha.", img: "/assets/hipmi/forum.jpg" },
  { tag: "05 / PROTECT", t: "Anti-Scam Pengusaha", d: "Latihan menghadapi penipuan yang mengincar pelaku usaha, bersama Satgas PASTI.", href: "#antiscam", highlight: true }
];

export const AGENDA = [
  { month: "OKT", day: "10", cat: "forum", t: "Menemukan Peluang di Tengah Perubahan", time: "09.00 WIB · Kota Malang", sample: true },
  { month: "OKT", day: "18", cat: "jejaring", t: "Satu Meja, Banyak Peluang Kolaborasi", time: "13.00 WIB · Kota Malang", sample: true },
  { month: "OKT", day: "25", cat: "jejaring", t: "Kenal Lebih Dekat, Tumbuh Lebih Jauh", time: "18.30 WIB · Kota Malang", sample: true }
];
export const AGENDA_CATS = [["semua", "Semua"], ["forum", "Forum"], ["kelas", "Kelas"], ["jejaring", "Jejaring"]];

export const DIRECTORY = [
  { init: "SA", cat: "Digital", t: "Sunrise Ads", d: "Performance marketing, marketplace, dan edukasi digital marketing.", owner: "Surya Indra Permana" },
  { init: "RR", cat: "F&B", t: "Ruang Rasa", d: "Produk kuliner lokal dengan peluang pengembangan pasar dan distribusi.", sample: true },
  { init: "MP", cat: "Properti", t: "Malang Properti", d: "Layanan properti untuk kebutuhan hunian dan pengembangan usaha.", sample: true },
  { init: "JM", cat: "Wisata", t: "Jelajah Malang", d: "Pengalaman perjalanan dan kolaborasi wisata di wilayah Malang.", sample: true }
];
export const DIRECTORY_CATS = ["Semua", "Digital", "F&B", "Properti", "Wisata"];

export const PARTNERS = [
  { k: "Pemerintah daerah", t: "Pemerintah Kota Malang", d: "Sinergi untuk mendukung pengembangan UMKM." },
  { k: "Pangan & pertanian", t: "Dispangtan Kota Malang", d: "Kolaborasi pemasaran hasil budi daya melalui HIPMI Fresh Market." },
  { k: "Literasi keuangan", t: "Anti-Scam Generation", d: "Edukasi anti-penipuan untuk pengusaha muda lewat simulator telepon penipu.", href: "/anti-scam-generation/" },
  { k: "Peluang kolaborasi", t: "Ruang bagi bisnis Anda", d: "Mulai percakapan dan temukan kesempatan bertumbuh bersama.", href: "#kontak" }
];

/*
 * SOROTAN: Rakercab V & Forbiscab HIPMI Kota Malang, 11 Oktober 2026.
 * Foto diambil dari artikel media yang meliput (kredit & tautan ke artikel asli).
 */
export const HIGHLIGHT = {
  event: "Rakercab V & Forbiscab · Lead to Impact",
  date: "Minggu, 11 Oktober 2026 · Hotel The Alana",
  slides: [
    { img: "/assets/hipmi/rakercab/sambutan-podium.jpg", w: 1600, h: 900, alt: "Sambutan di podium Rakercab V HIPMI Kota Malang", t: "Menyatukan kekuatan bisnis pengusaha muda", src: "Malang Point", href: "https://malangpoint.com/2026/10/hipmi-kota-malang-jadikan-rakercab-v-momentum-menyatukan-kekuatan-bisnis-dan-mencetak-pengusaha-muda/" },
    { img: "/assets/hipmi/rakercab/foto-bersama.jpg", w: 1600, h: 900, alt: "Foto bersama pengurus dan tamu Rakercab V dengan plakat Lead to Impact", t: "Lead to Impact: Shaping Businesses, Transforming the Future", src: "Suara Pancasila", href: "https://suarapancasila.id/hipmi-kota-malang-gelar-rakercab-v-perkuat-ekosistem-bisnis-dan-cetak-pengusaha-muda-kampus/" },
    { img: "/assets/hipmi/rakercab/penyerahan-plakat.jpg", w: 1600, h: 900, alt: "Penyerahan plakat Lead to Impact di Rakercab V HIPMI Kota Malang", t: "Kolaborasi harus berbuah peluang bisnis", src: "Posmo News", href: "https://posmonews.com/2026/10/11/rakercab-hipmi-malang-kolaborasi-harus-berbuah-peluang-bisnis/" },
    { img: "/assets/hipmi/rakercab/sambutan-ketum.jpg", w: 1200, h: 640, alt: "Sambutan Ketua Umum BPC HIPMI Kota Malang Hendi Suryo Leksono", t: "Sambutan Ketua Umum Hendi Suryo Leksono", src: "Bangsa Online", href: "https://bangsaonline.com/berita/168303/rakercab-v-hipmi-kota-malang-rumuskan-program-penguatan-ekosistem-bisnis" },
    { img: "/assets/hipmi/rakercab/pembukaan-gong.jpg", w: 990, h: 658, alt: "Pemukulan gong pembukaan Rakercab V HIPMI Kota Malang", t: "Pembukaan Rakercab V, program kerja dimatangkan", src: "Kabar Karya", href: "https://kabarkarya.com/rakercab-v-hipmi-kota-malang-matangkan-program-kerja-kolaborasi-bisnis-j" }
  ]
};

/* Liputan media tentang Rakercab V (judul sesuai artikel asli) */
export const COVERAGE = [
  { src: "Malang Point", t: "HIPMI Kota Malang Jadikan Rakercab V Momentum Menyatukan Kekuatan Bisnis dan Mencetak Pengusaha Muda", href: "https://malangpoint.com/2026/10/hipmi-kota-malang-jadikan-rakercab-v-momentum-menyatukan-kekuatan-bisnis-dan-mencetak-pengusaha-muda/" },
  { src: "Kabar Karya", t: "Rakercab V HIPMI Kota Malang Matangkan Program Kerja, Kolaborasi Bisnis Jadi Kunci", href: "https://kabarkarya.com/rakercab-v-hipmi-kota-malang-matangkan-program-kerja-kolaborasi-bisnis-j" },
  { src: "Jatim Point", t: "HIPMI Kota Malang Bidik Pengusaha Muda Naik Kelas, 15 Kampus Masuk Ekosistem Kewirausahaan", href: "https://jatimpoint.com/2026/10/11/hipmi-kota-malang-bidik-pengusaha-muda-naik-kelas-15-kampus-masuk-ekosistem-kewirausahaan/" },
  { src: "Newsnoid", t: "HIPMI Kota Malang Gelar Rakercab V dan Forbiscab, Usung Semangat “Lead to Impact”", href: "https://newsnoid.com/jawa-timur/hipmi-kota-malang-gelar-rakercab-v-dan-forbiscab-usung-semangat-lead-to-impact/" },
  { src: "Indo Newsdaily", t: "HIPMI Kota Malang Gelar Rakercab V dan Forbiscab, Lantik 14 HIPMI Perguruan Tinggi", href: "https://indonewsdaily.com/hipmi-kota-malang-gelar-rakercab-v-dan-forbiscab-lantik-14-hipmi-perguruan-tinggi" },
  { src: "Bangsa Online", t: "Rakercab V Hipmi Kota Malang Rumuskan Program Penguatan Ekosistem Bisnis", href: "https://bangsaonline.com/berita/168303/rakercab-v-hipmi-kota-malang-rumuskan-program-penguatan-ekosistem-bisnis" },
  { src: "Suara Pancasila", t: "HIPMI Kota Malang Gelar Rakercab V, Perkuat Ekosistem Bisnis dan Cetak Pengusaha Muda Kampus", href: "https://suarapancasila.id/hipmi-kota-malang-gelar-rakercab-v-perkuat-ekosistem-bisnis-dan-cetak-pengusaha-muda-kampus/" },
  { src: "Ngalam Utas", t: "Rakercab V HIPMI Kota Malang, Momentum Cetak Wirausaha Muda Berdaya Saing", href: "https://ngalamutas.com/rakercab-v-hipmi-kota-malang-momentum-cetak-wirausaha-muda-berdaya-saing/" },
  { src: "Posmo News", t: "Rakercab HIPMI Malang: Kolaborasi Harus Berbuah Peluang Bisnis", href: "https://posmonews.com/2026/10/11/rakercab-hipmi-malang-kolaborasi-harus-berbuah-peluang-bisnis/" },
  { src: "Jadi Kabar", t: "HIPMI Kota Malang Perkuat Sinergi Bisnis, Cetak Pengusaha Muda Berdaya Saing", href: "https://jadikabar.id/hipmi-kota-malang-perkuat-sinergi-bisnis-cetak-pengusaha-muda-berdaya-saing/" }
];

/* Kabar HIPMI: berita nyata dari liputan media (menggantikan konten contoh) */
export const NEWS = [
  { cat: "Rakercab V", date: "11 Oktober 2026", src: "Malang Point", t: "HIPMI Kota Malang Jadikan Rakercab V Momentum Menyatukan Kekuatan Bisnis dan Mencetak Pengusaha Muda", d: "Rapat Kerja Cabang V dan Forum Bisnis Cabang bertema Lead to Impact di Hotel The Alana.", img: "/assets/hipmi/rakercab/sambutan-podium.jpg", href: "https://malangpoint.com/2026/10/hipmi-kota-malang-jadikan-rakercab-v-momentum-menyatukan-kekuatan-bisnis-dan-mencetak-pengusaha-muda/" },
  { cat: "Kewirausahaan kampus", date: "11 Oktober 2026", src: "Jatim Point", t: "HIPMI Kota Malang Bidik Pengusaha Muda Naik Kelas, 15 Kampus Masuk Ekosistem Kewirausahaan", d: "Perguruan tinggi di Malang masuk ke ekosistem kewirausahaan HIPMI.", img: "/assets/hipmi/rakercab/kampus-sambutan.jpg", href: "https://jatimpoint.com/2026/10/11/hipmi-kota-malang-bidik-pengusaha-muda-naik-kelas-15-kampus-masuk-ekosistem-kewirausahaan/" },
  { cat: "Literasi keuangan", date: "12 Oktober 2026", src: "Malang Point", t: "OJK-HIPMI Perkuat Kolaborasi, Bidik UMKM Malang Naik Kelas Lewat Literasi dan Inklusi Keuangan", d: "Kolaborasi OJK dan HIPMI untuk literasi serta inklusi keuangan UMKM Malang.", img: "/assets/hipmi/rakercab/ojk-hipmi.jpg", href: "https://malangpoint.com/2026/10/ojk-hipmi-perkuat-kolaborasi-bidik-umkm-malang-naik-kelas-lewat-literasi-dan-inklusi-keuangan/" }
];

export const OJK_COLLAB = {
  img: "/assets/hipmi/rakercab/ojk-hipmi.jpg", w: 1600, h: 1137,
  alt: "Perwakilan HIPMI Kota Malang dan OJK dalam kegiatan kolaborasi literasi keuangan",
  t: "OJK-HIPMI Perkuat Kolaborasi, Bidik UMKM Malang Naik Kelas Lewat Literasi dan Inklusi Keuangan",
  src: "Malang Point", date: "12 Oktober 2026",
  href: "https://malangpoint.com/2026/10/ojk-hipmi-perkuat-kolaborasi-bidik-umkm-malang-naik-kelas-lewat-literasi-dan-inklusi-keuangan/"
};

export const INSTAGRAM = {
  profile: "https://www.instagram.com/hipmimalang/",
  posts: [
    { date: "1 Oktober 2026", href: "https://www.instagram.com/hipmimalang/p/Dd-tKEZxhaG/" },
    { date: "1 Oktober 2026", href: "https://www.instagram.com/beraniberhsl/reel/Dd-f6sSTwDd/" },
    { date: "30 September 2026", href: "https://www.instagram.com/hipmimalang/p/Dd6QpMIIvXT/" },
    { date: "29 September 2026", href: "https://www.instagram.com/hipmimalang/p/Dd44x9tTGmj/" }
  ]
};
export const YOUTUBE = {
  channel: "https://www.youtube.com/@hipmi_tv",
  videos: [
    { t: "Pengambilan Nomor Urut Caketum BPP HIPMI 2026–2029 | Munas XVIII HIPMI", href: "https://www.youtube.com/watch?v=1_npHxPLV3M" },
    { t: "Ira Avisha Memperluas Bisnisnya Berkat Jaringan HIPMI", href: "https://www.youtube.com/watch?v=WgqcrpdE4hg" },
    { t: "Rama Datau Ketua Umum HIPMI Jaya yang pernah di Demo", href: "https://www.youtube.com/watch?v=-EcsgZqKuew" },
    { t: "Ryan Haroen Tak Ingin Sendirian dalam Membangun Bisnis butuh Kolaborasi", href: "https://www.youtube.com/watch?v=LAktPKMdgi4" }
  ]
};

export const LEADERS = [
  { role: "Ketua Umum", name: "Hendi Suryo Leksono" },
  { role: "Wakil Ketua Umum", name: "Reynaldi Angga Pratama Sazali" },
  { role: "Sekretaris Umum", name: "Aditya Eka Putra" },
  { role: "Bendahara Umum", name: "Laksmana Sudiro Caesareno" }
];
export const LEADERS_NOTE = "Susunan berdasarkan draf permohonan SK pengurus tertanggal 25 September 2026.";
export const BIDANG = [
  ["Bidang I · Organisasi, Keanggotaan dan Kaderisasi", 33],
  ["Bidang II · Keuangan, Perbankan dan Perencanaan Pembangunan", 20],
  ["Bidang III · ESDM, Lingkungan Hidup dan Kehutanan", 16],
  ["Bidang IV · Perindustrian dan Perdagangan", 17],
  ["Bidang V · Sinergitas BUMN dan BUMD", 18],
  ["Bidang VI · Maritim, Kelautan dan Perikanan", 10],
  ["Bidang VII · Pertanian, Perkebunan dan Peternakan", 15],
  ["Bidang VIII · Pariwisata, Ekonomi Kreatif dan Infokom", 20],
  ["Bidang IX · UMKM, Koperasi dan Kewirausahaan", 11],
  ["Bidang X · Infrastruktur Tata Ruang, Properti dan Perhubungan", 14],
  ["Bidang XI · Pendidikan, Riset, Inovasi, Ketenagakerjaan, Kesehatan, Pemuda dan Olahraga", 19],
  ["Bidang XII · Investasi dan Kerjasama Antar Daerah", 13],
  ["Dewan Pembina", 7],
  ["Dewan Kehormatan", 5]
];

export const MEMBERSHIP = [
  { t: "Jejaring yang relevan", d: "Terhubung dengan pengusaha lintas industri dan pengalaman." },
  { t: "Ruang belajar bersama", d: "Bertukar pengalaman, wawasan, dan praktik menjalankan usaha." },
  { t: "Peluang kolaborasi", d: "Menemukan titik temu untuk kemitraan dan pengembangan pasar." }
];

export const LINKEDIN = "https://id.linkedin.com/company/bpc-hipmi-kota-malang";
