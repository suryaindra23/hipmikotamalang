# Satgas PASTI · Scam Call Simulator (Astro)

## Menjalankan
```bash
npm install
npm run dev      # http://localhost:4321  (tambahkan -- --host untuk dibuka dari HP di Wi-Fi yang sama)
npm run build    # hasil statis di folder dist/, siap diunggah ke hosting mana pun
npm run preview  # cek hasil build
```

## Halaman
| URL | File |
|---|---|
| `/` | `src/pages/index.astro` (halaman utama HIPMI Kota Malang, ringkas: hero, program, teaser anti-scam, kabar, keanggotaan) |
| `/tentang/` | `src/pages/tentang.astro` (organisasi, fokus, kepengurusan) |
| `/kegiatan/` | `src/pages/kegiatan.astro` (sorotan Rakercab V, agenda, berita, media sosial) |
| `/direktori/` | `src/pages/direktori.astro` (direktori bisnis, kolaborasi) |
| `/anti-scam-usaha/` | `src/pages/anti-scam-usaha.astro` (SOP usaha, alat acara, cara lapor) |
| `/anti-scam-generation/` | `src/pages/anti-scam-generation/index.astro` (landing singkat: hero, modus, 5 pilar + makna logo, Cek 2L) |
| `/anti-scam-generation/data/` | Data & masalah (DataSection + PainPoints) |
| `/anti-scam-generation/pemandu/` | Pemandu simulator (Guides) |
| `/anti-scam-generation/lapor/` | Cara lapor, susun kronologi, kontak resmi (Lapor + Panduan + Kanal) |
| `/anti-scam-generation/layanan/` | Konsultasi hukum & psikolog (Layanan) |
| `/game/` | `src/pages/game/index.astro` (simulator, gaya playful) |
| `/dashboard/` | `src/pages/dashboard.astro` (dashboard dampak, internal) |
| `/poster/` | `src/pages/poster.astro` (poster QR A4) |
| `/acara/` | `src/pages/acara.astro` (mulai ranking acara: buat kode, pilih paket) |
| `/ranking/?event=KODE` | `src/pages/ranking.astro` (papan ranking live untuk proyektor) |
| `/hipmi-malang/` | dialihkan ke `/` (alamat lama) |

## Yang paling sering diedit
- **Skenario telepon:** `src/data/scenarios.js`
- **Karakter & gambar:** `src/data/characters.js` (gambar di `public/assets/char/`)
- **Dialog Pak Hudiyanto & Pak Farid:** `src/data/guides.js`
- **Bahasa sesuai umur (remaja / dewasa / senior):** `src/data/age-voice.js` (kamus istilah, pelajaran per kelompok, pengaturan timer/suara untuk 50+)
- **Layanan hukum & psikolog:** `src/data/services.js` (isi `contact.href` untuk mengaktifkan tombol)
- **Section landing:** `src/components/*.astro` (menu navbar & footer: `src/data/asg-nav.js`, kerangka halaman: `src/layouts/AsgPage.astro`)
- **Pengumpulan data semua pemain:** isi `ENDPOINT` di `src/scripts/analytics.js`
- **Logo OJK:** simpan di `public/assets/logo-ojk.svg`, lalu aktifkan baris di `src/components/SiteHeader.astro`

## Ranking saat acara onsite
1. Buka `/acara/` (menu **Ranking** di landing), buat kode acara (mis. `HIPMI-RAKER5`), pilih paket, tekan **Mulai ranking** di laptop proyektor.
2. Peserta scan QR di layar → isi nama panggilan → selesaikan semua telepon. Skor masuk otomatis (`/game/?event=KODE`).
3. Urutan: poin tertinggi, lalu waktu tercepat. Satu HP tampil sekali (skor terbaik). Tombol **Moderasi** menyembunyikan nama yang tidak pantas.
4. Main bersama di layar tetap bisa lewat **mode kelas** (`/game/?mode=kelas`).

**Supaya skor dari banyak HP terkumpul (wajib untuk acara sungguhan):** lihat bagian *Deploy ke Vercel* di bawah.

Tanpa `.env`, ranking berjalan di **mode lokal**: skor hanya tersimpan di perangkat yang memainkannya (cukup untuk uji coba atau main bergiliran di satu laptop). Catatan: anon key memang publik; database hanya mengizinkan baca dan tambah skor, tapi orang yang paham teknis tetap bisa mengirim skor palsu. Untuk lomba berhadiah, cek ulang pemenang di layar HP-nya.

## Deploy ke Vercel (hipmikotamalang.com) + database Supabase

Panduan lengkap untuk panitia (langkah demi langkah, dua cara, dan tabel masalah umum): **[PANDUAN_DATABASE.md](PANDUAN_DATABASE.md)**.

**A. Database (sekali saja, ±5 menit)**
1. Buat project gratis di [supabase.com](https://supabase.com). Region: **Southeast Asia (Singapore)** supaya cepat dari Malang.
2. **SQL Editor → New query** → tempel seluruh isi `supabase/leaderboard.sql` → **Run**. Hasilnya: tabel `asg_scores`, izin baca+tambah saja untuk pengunjung, dan rem anti-spam (maks. 10 kiriman per HP per 10 menit, 5.000 baris per acara).
3. **Project Settings → API Keys**, salin **Project URL** dan **anon / publishable key**. Jangan pakai *service_role / secret key*: kunci ini ikut terkirim ke browser.

**B. Vercel**
1. Import repo/folder ini di Vercel. Framework terdeteksi **Astro** (`vercel.json` sudah mengatur build `npm run build` → `dist`).
2. **Settings → Environment Variables**, centang Production + Preview:
   - `PUBLIC_ASG_SUPABASE_URL` = Project URL
   - `PUBLIC_ASG_SUPABASE_KEY` = anon / publishable key
3. **Deployments → Redeploy**. Nilai variabel ditanam saat build, jadi setiap kali variabel diubah harus redeploy.
4. **Settings → Domains** → tambah `hipmikotamalang.com` dan `www.hipmikotamalang.com`. Di pengelola DNS domain, isi record yang ditampilkan Vercel (biasanya `A @ 76.76.21.21` dan `CNAME www cname.vercel-dns.com`). Alamat utama: `www.hipmikotamalang.com` (domain tanpa www dialihkan ke sana oleh Vercel). Atur pengalihan **hanya** di Vercel Domains, jangan di `vercel.json`, supaya tidak terjadi redirect bolak-balik.

**C. Cek sebelum acara**
1. Lokal: salin `.env.example` jadi `.env`, isi dua nilai yang sama, lalu `npm run db:check`. Harus muncul tiga centang (baca, tulis, tidak bisa hapus). Hapus baris uji: `delete from public.asg_scores where event = 'CEK-KONEKSI';`
2. Di situs: buka `https://hipmikotamalang.com/acara/` → buat kode → di layar ranking tidak boleh ada tulisan "mode lokal". Main sekali dari HP lain, skor harus muncul di proyektor dalam ±4 detik.
3. Project Supabase gratis **dijeda otomatis setelah 7 hari tanpa aktivitas**. Buka dashboard Supabase (atau mainkan sekali) 1–2 hari sebelum acara supaya aktif.

**Perawatan data** (SQL Editor, contoh ada di akhir `leaderboard.sql`): hapus nama tidak pantas, hapus satu acara, atau bersihkan data lebih dari 6 bulan.

Situs dipasang di root domain. Kalau dipasang di sub-folder, atur `base` di `astro.config.mjs` dan sesuaikan link yang diawali `/`.

Versi HTML sebelum migrasi disimpan di `_arsip-html/` (boleh dihapus kalau sudah tidak diperlukan).
