# Riset Pain Point: Satgas PASTI

**Satgas PASTI** (Satuan Tugas Pemberantasan Aktivitas Keuangan Ilegal) adalah gugus tugas lintas kementerian/lembaga yang dikoordinasikan OJK, penerus Satgas Waspada Investasi (SWI). Sejak 22 November 2024, Satgas PASTI bersama industri keuangan menjalankan **Indonesia Anti-Scam Centre (IASC)** untuk menerima laporan korban penipuan dan memblokir rekening pelaku.

> Data di bawah dihimpun dari pemberitaan dan siaran pers OJK hingga November 2026. Tanggal batas data berbeda-beda antar sumber, jadi sebelum dipakai di materi resmi, cocokkan dulu dengan rilis terbaru di ojk.go.id / iasc.ojk.go.id.

## 1. Angka kunci

| Indikator | Angka | Batas data | Sumber |
|---|---|---|---|
| Laporan penipuan masuk ke IASC | ±637.055 laporan | 31 Jul 2026 | Kontan, Pasardana |
| Rekening pelaku diblokir | ±607.210 rekening | 31 Jul 2026 | Kontan |
| Total kerugian yang dilaporkan | Rp9,1 triliun | 14 Jan 2026 | Kontan, Bisnis |
| Dana korban berhasil diblokir | ±Rp724 miliar | 30 Jul 2026 | Pasardana, Infobank |
| Dana yang dikembalikan ke korban | ±Rp204 miliar | 31 Jul 2026 | Kontan |
| Entitas ilegal dihentikan (2026) | 1.489 entitas, terbanyak pinjol | 28 Okt 2026 | Databoks |
| Entitas ilegal dihentikan (kumulatif 2017–Mar 2026) | 14.959, di antaranya 12.824 pinjol | 31 Mar 2026 | OJK |
| Nomor telepon yang dilaporkan korban | 22.993 nomor | 2025 | Infobank |
| Modus #1 (laporan terbanyak) | Penipuan transaksi belanja: 64.933 laporan, Rp1,14 T | 30 Nov 2025 | CNBC Indonesia |
| Modus #2 (kerugian terbesar) | **Fake call**: 39.978 laporan, **Rp1,54 T** | 30 Nov 2025 | CNBC Indonesia |

**Kesimpulan:** *fake call* (telepon palsu yang mengaku dari bank, kurir, atau lembaga resmi) berada di urutan kedua dari sisi jumlah laporan, tetapi kerugiannya **paling besar**. Kerugian per laporannya rata-rata ±Rp38 juta, dua kali lipat penipuan belanja (±Rp17 juta). Ini alasan kuat untuk menjadikan **Scam Call Simulator** inti gamenya.

## 2. Pain point (masalah yang dihadapi Satgas PASTI)

### P1. Korban terlambat melapor
- OJK menyebut **12 jam pertama** sebagai waktu kritis. Setelah itu dana biasanya sudah berpindah berlapis-lapis.
- Ada korban yang baru melapor **sekitar satu bulan** kemudian karena baru tahu IASC itu ada.
- Penyebabnya: tidak tahu harus lapor ke mana, malu ("kok bisa ketipu"), dan mengira uang tidak mungkin kembali.

### P2. Jurang besar antara kerugian dan dana yang diselamatkan
- Kerugian Rp9,1 T dibandingkan dana yang diblokir sekitar Rp724 M (±8%), dan yang **sudah kembali ke korban hanya sekitar Rp204 M (±2%)**. *(Perbandingan ini kasar karena batas datanya berbeda.)*
- Artinya penindakan setelah kejadian saja tidak cukup. **Pencegahan sebelum transfer** jauh lebih berdampak.

### P3. Whack-a-mole: entitas ilegal terus tumbuh lagi
- Ada 12.824 pinjol ilegal yang dihentikan sejak 2017, tetapi ribuan muncul lagi setiap tahun. Membuat domain, aplikasi, dan akun media sosial baru itu murah dan cepat.
- Pemblokiran bersifat reaktif dan selalu tertinggal satu langkah.

### P4. Pelaku makin canggih
- Uang dilarikan lewat **rekening penampungan berlapis**, *virtual account*, dan **kripto**, sehingga sulit ditelusuri dan dikembalikan.
- Rekening dibeli atau disewa dari warga (rekening *mule*). Jumlah rekening yang diblokir sudah lebih dari 600 ribu.
- **AI deepfake**: suara atau video tiruan anak, atasan, atau pejabat. OJK menyebut penyalahgunaan AI untuk *impersonation* dan *fake call* sebagai modus 2026.
- Sindikat lintas negara (*scam compound* di Asia Tenggara) di luar yurisdiksi penegak hukum Indonesia.

### P5. Penipu menyamar jadi Satgas PASTI / IASC sendiri
- Satgas PASTI sudah memperingatkan adanya **situs palsu yang meniru IASC**. Ini *recovery scam*: korban yang sudah tertipu dihubungi lagi dengan janji "dana bisa dikembalikan asal bayar biaya admin".
- Kepercayaan publik pada kanal resmi justru dimanfaatkan pelaku.

### P6. Laporan tidak lengkap
- Bukti transaksi, nomor rekening tujuan, dan tangkapan layar sering tidak lengkap, sehingga pemblokiran tertunda.
- Korban panik dan tidak tahu data apa yang harus disimpan.

### P7. Edukasi belum "nempel"
- Indeks literasi keuangan naik, tetapi kerugian juga terus naik. Orang **tahu** teori ("jangan kasih OTP") tapi tetap **kalah saat ditekan** secara psikologis: panik, takut, terburu-buru, dan percaya pada otoritas palsu.
- Materi yang ada (booklet, seminar, poster) bersifat satu arah dan tidak melatih *refleks* di situasi nyata.
- Segmen rentan berbeda kebutuhannya: lansia (fake call, deepfake keluarga), Gen Z (investasi bodong, judol, *job scam*), ibu rumah tangga & UMKM (belanja online, kurir APK).

## 3. Apa yang perlu dilakukan Satgas PASTI (rekomendasi)

| # | Rekomendasi | Pain point | Bentuk konkret di website |
|---|---|---|---|
| R1 | **Pre-bunking lewat simulasi.** Latih refleks sebelum kejadian, bukan sekadar memberi informasi. Riset *inoculation theory* menunjukkan paparan terkontrol pada taktik manipulasi meningkatkan daya tahan. | P7, P2 | Game **Scam Call Simulator** |
| R2 | **Kampanye "Lapor Secepatnya"** dengan pesan tunggal: *tutup telepon, simpan bukti, lapor dalam 12 jam*. | P1 | Hero CTA, blok "Golden Time" |
| R3 | **Checklist bukti laporan** satu layar: apa yang harus disimpan sebelum melapor. | P6 | Blok "Siapkan sebelum lapor" |
| R4 | **"Satgas PASTI tidak pernah…"**: daftar tegas untuk melawan peniruan (tidak minta biaya, tidak minta OTP, tidak menghubungi duluan via WA pribadi). | P5 | Blok anti-impersonation + level game |
| R5 | **Normalisasi korban.** Narasi "siapa pun bisa kena" untuk menurunkan rasa malu sehingga orang mau melapor. | P1 | Copy landing + layar akhir game |
| R6 | **Konten per segmen** (lansia, pelajar, UMKM) dan **mode keluarga**: anak muda mengajak orang tua bermain. | P7 | Fitur "Tantang keluarga" (share) |
| R7 | **Kerja sama operator seluler & bank**: label "terindikasi penipuan" di caller ID, jeda transfer untuk penerima baru. | P3, P4 | Tidak di website, rekomendasi kebijakan |
| R8 | **Ukur dampak**, bukan jumlah tayang: waktu rata-rata hingga melapor, persentase laporan lengkap, skor sebelum/sesudah main game. | Semua | Analytics game |

## 4. Konsep game: Scam Call Simulator

- **Core loop:** telepon masuk, karakter penelepon bicara, pemain menandai 🚩 *red flag*, pemain memilih respons, lalu konsekuensi muncul (saldo aman atau terkuras).
- **Mekanik tekanan:** timer saat penelepon mendesak, meniru taktik *urgency*.
- **6 skenario** sesuai modus nyata: CS bank palsu (OTP), kurir APK, deepfake suara anak, investasi "cuan pasti", debt collector pinjol ilegal, dan **"petugas IASC/Satgas PASTI" palsu** (*recovery scam*).
- **Penutup tiap level:** ringkasan red flag, "seharusnya kamu…", dan langkah lapor resmi.
- **Karakter:** didefinisikan di `game/characters.js`. Ilustrasi final tinggal diganti dengan mengisi `image: "assets/nama.png"`.

## Sumber
- Kontan: IASC terima 637.055 laporan hingga Juli 2026; kerugian Rp9,1 T per 14 Jan 2026; tantangan IASC
- Pasardana / Infobank: Satgas PASTI tutup 1.220 entitas, Rp724 M dana dibekukan (Jul 2026)
- Databoks Katadata: 1.489 entitas ilegal diblokir hingga 28 Okt 2026
- OJK siaran pers: Satgas PASTI hentikan 953 entitas (Q1 2026), kumulatif 14.959
- CNBC Indonesia: 10 modus penipuan terbanyak (Des 2025)
- Republika: 12 jam pertama krusial selamatkan dana korban scam (Agu 2025)
- Bisnis.com: OJK ungkap kerugian Rp9 T, IASC kembalikan Rp161 M (Jan 2026)
