# DESIGN.md: Satgas PASTI · Scam Call Simulator

## Arah dari pemilik proyek
- **Pilihan:** "Game yang playful". Lebih ceria dan interaktif, menonjolkan karakter 3D dan nuansa game.
- **Dial:** ENERGY 3 / RHYTHM 3 / MOTION 2

## Pembaruan arah landing page (permintaan pemilik proyek)
- **Landing page mengikuti identitas visual ojk.go.id.** Pemilik proyek meminta landing "sama dengan ojk.go.id". Ini override eksplisit atas larangan meniru tampilan situs lain (R-30), dicatat di sini.
- **Diamati dari ojk.go.id:** font Montserrat, merah brand `#BD1F27`, header putih + nav tebal hitam, hero gradasi merah dengan judul putih tebal dan tombol outline putih, judul section merah, kartu abu radius ±12px, grid "Tautan Pintas" bergaris tipis, footer charcoal + bar merah.
- **Dial landing:** ENERGY 1 / RHYTHM 2 / MOTION 1 (situs layanan publik).
- **Game tetap bergaya playful** (arah sebelumnya, di bawah). Pemilik proyek tidak meminta game diubah.
- **Logo resmi tidak disalin dari situs OJK.** Ada slot `assets/logo-ojk.svg`. Selama file itu belum ada, header menampilkan teks nama lembaga.

## Halaman utama HIPMI Kota Malang (`/`)
- **Arah dari pemilik:** tiru konsep homepage HIPMI Kota Malang (hipmi-kota-malang-ui.gundulterang.chatgpt.site); profil organisasi + Anti-Scam Pengusaha sebagai program unggulan.
- **Gaya diambil dari referensi:** Manrope, teks `#111820`, abu `#5B6878`, biru HIPMI `#1D5F92`, garis `#DCE5EC`, latar `#F6F9FC`; tombol pill, foto sudut besar, daftar bernomor 01/02/03, garis kiri biru.
- **Isi:** agenda, direktori, dan berita ditandai "contoh" seperti di referensi (`src/data/hipmi.js`). FAQ referensi tidak dibawa karena tidak ada jawabannya.
- **Foto:** `public/assets/hipmi/pengurus.webp` (kredit Malang Posco Media) dan `forum.jpg` dari situs referensi.
- **Highlight Rakercab V (11 Okt 2026):** 6 foto di `public/assets/hipmi/rakercab/`, diambil dari artikel media atas permintaan pemilik proyek. Setiap foto dikreditkan dan ditautkan ke artikelnya (Malang Point, Suara Pancasila, Posmo News, Bangsa Online, Kabar Karya). Data di `HIGHLIGHT`, `COVERAGE`, `NEWS`, `OJK_COLLAB` pada `src/data/hipmi.js`.
- **Logo:** `public/assets/logo-hipmi.png` dari Wikimedia Commons.
- **Kontras:** abu di putih 5.05, biru di putih 6.77, putih di biru 6.77.

## Keputusan desain game (ditulis agen, satu baris alasan per keputusan)
- **Palet:** navy `#14213D` (tinta utama, warna "layar telepon"), kuning `#FFC93C` (warna energi game, sorotan skor), merah `#D62839` (aksen tunggal = red flag / bahaya / CTA utama). Krem `#FFF6E9` dan putih sebagai netral. Hijau `#1F7A5C` khusus status "aman" di game (semantik, bukan dekorasi).
- **Tipografi:** Bricolage Grotesque untuk judul karena bentuknya quirky seperti poster game, Plus Jakarta Sans untuk teks karena huruf buatan Indonesia (Tokotype) yang terbaca jelas di layar kecil.
- **Motif identitas:** bendera merah 🚩 + gelembung panggilan telepon, diulang di landing (bullet, roster penelepon) dan di game (tombol tandai).
- **Gaya tombol:** border tebal + bayangan keras offset yang "turun" saat ditekan, supaya terasa seperti tombol game yang bisa dipencet (affordance), bukan dekorasi.
- **Radius:** 14px untuk kartu, 12px untuk tombol, lingkaran hanya untuk avatar dan tombol angkat/tolak telepon (meniru UI panggilan sungguhan).
- **Motion:** dering telepon (memberi sinyal ada panggilan), tekan tombol, dan reveal per blok section untuk mengatur tempo cerita. Semua berhenti di `prefers-reduced-motion`.

## Kontras (dihitung, WCAG)
| Pasangan | Rasio |
|---|---|
| Putih di merah `#D62839` | 4.97 |
| Navy di kuning `#FFC93C` | 10.4 |
| Navy di krem | 14.92 |
| Abu `#4E5870` di krem | 6.64 |
| Putih di hijau `#1F7A5C` | 5.25 |
| Abu terang `#B9C3D6` di navy | 9.01 |
