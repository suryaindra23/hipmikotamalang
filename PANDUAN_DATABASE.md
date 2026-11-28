# Panduan: Menghubungkan Database Ranking ke Vercel

Panduan ini untuk panitia atau admin situs **hipmikotamalang.com**. Setelah selesai, skor dari HP semua peserta langsung muncul di layar proyektor (`/ranking/`). Waktu yang dibutuhkan ±15 menit, dan semua layanannya gratis.

> **Kenapa perlu?** Tanpa database, papan ranking berjalan dalam **mode lokal**: skor hanya tersimpan di perangkat yang memainkannya, jadi skor dari HP peserta tidak sampai ke proyektor.

**Yang dibutuhkan**
- Akun **Vercel** yang memegang project situs ini
- Akun **Supabase** (daftar gratis di supabase.com, bisa pakai login GitHub atau Google)
- File `supabase/leaderboard.sql` dari folder project ini

Ada dua cara. **Pilih salah satu saja.**

| | Cara A: Manual (disarankan) | Cara B: Lewat Marketplace Vercel |
|---|---|---|
| Cocok untuk | Siapa saja; paling mudah dipahami | Yang ingin semua diurus dari dashboard Vercel |
| Isi variabel | Diketik sendiri (2 variabel) | Diisi otomatis oleh Vercel |
| Tagihan Supabase | Akun Supabase sendiri | Lewat akun Vercel |

---

## Langkah 1 · Buat database di Supabase

### Cara A (manual)
1. Buka **supabase.com** → **Start your project** → masuk.
2. Klik **New project**.
   - **Name:** `anti-scam-generation` (bebas)
   - **Database Password:** klik *Generate*, lalu simpan di pengelola kata sandi. Password ini **tidak** dipakai di situs.
   - **Region:** **Southeast Asia (Singapore)**, region terdekat dari Malang.
   - **Plan:** Free
3. Klik **Create new project** dan tunggu ±2 menit sampai statusnya hijau.

### Cara B (Marketplace Vercel)
1. Buka **vercel.com** → pilih project situs → tab **Storage**.
2. Klik **Create Database** → pilih **Supabase** → **Continue**.
3. Region: **Singapore**, plan: **Free** → **Create**.
4. Saat ditanya, **Connect** ke project situs ini dan centang environment **Production** dan **Preview**.
5. Klik **Open in Supabase** untuk lanjut ke Langkah 2.

---

## Langkah 2 · Buat tabel ranking (sama untuk Cara A dan B)
1. Di dashboard Supabase, buka menu kiri **SQL Editor** → **New query**.
2. Buka file `supabase/leaderboard.sql` di project ini, salin **seluruh** isinya, lalu tempel ke editor.
3. Klik **Run**. Harus muncul pesan **"Success. No rows returned"**.
4. Cek di menu **Table Editor**: harus ada tabel **`asg_scores`** yang masih kosong.

File ini sekaligus memasang pengamanan:
- Pengunjung hanya bisa **membaca** dan **menambah** skor. Mereka tidak bisa mengubah atau menghapus skor.
- Ada rem anti-spam: maksimal 10 kiriman per HP setiap 10 menit, dan 5.000 skor per acara.
- Yang disimpan hanya nama panggilan, tim, skor, lama main, kode acara, dan ID acak perangkat. **Tidak ada** nomor HP, email, atau umur.

File ini aman dijalankan ulang kapan saja; data yang sudah ada tidak terhapus.

---

## Langkah 3 · Isi variabel di Vercel

### Cara A (manual)
1. Di Supabase, buka **Project Settings** (ikon gerigi) → **API Keys** (di beberapa versi: **API**). Salin dua nilai:
   - **Project URL**, contoh `https://abcdefgh.supabase.co`
   - **Publishable key** (`sb_publishable_…`) **atau** **anon public key** (`eyJ…`)
2. Di Vercel, buka project → **Settings** → **Environment Variables**. Tambahkan dua variabel, dan centang **Production** dan **Preview** untuk keduanya:

   | Key | Value |
   |---|---|
   | `PUBLIC_ASG_SUPABASE_URL` | Project URL |
   | `PUBLIC_ASG_SUPABASE_KEY` | publishable / anon key |

3. Klik **Save**.

### Cara B (Marketplace)
Variabel sudah diisi otomatis, termasuk `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Situs ini sudah membaca nama-nama tersebut, jadi **tidak perlu menambah apa-apa**. Cukup pastikan keduanya ada di **Settings → Environment Variables**.

> ⚠️ **Jangan pernah** memakai **service_role key** atau **secret key** (`sb_secret_…`) sebagai nilai variabel `PUBLIC_…` atau `NEXT_PUBLIC_…`. Variabel dengan awalan itu ikut terkirim ke browser, sehingga siapa pun bisa membacanya. Kunci rahasia yang dibuat oleh integrasi Vercel (misalnya `SUPABASE_SERVICE_ROLE_KEY`) aman selama namanya tidak diubah, karena situs ini tidak membacanya.

---

## Langkah 4 · Redeploy (wajib)
Nilai variabel **ditanam saat build**, jadi situs harus dibangun ulang:
1. Vercel → tab **Deployments** → deployment teratas → menu **⋯** → **Redeploy**.
2. **Jangan** centang "Use existing Build Cache".
3. Tunggu sampai statusnya **Ready**.

Setiap kali variabel diubah, ulangi langkah ini.

---

## Langkah 5 · Uji sebelum acara
1. Buka **https://hipmikotamalang.com/acara/** → isi kode acara, misalnya `UJI-1` → **Mulai ranking**.
2. Lihat bagian bawah layar ranking. Kalau masih ada tulisan **"Mode lokal"**, berarti koneksi belum jalan; lihat bagian *Masalah umum* di bawah.
3. Scan QR dengan **HP lain** → isi nama → mainkan sampai selesai. Dalam ±4 detik nama itu harus muncul di layar ranking.
4. Hapus skor uji: di Supabase **SQL Editor**, jalankan:
   ```sql
   delete from public.asg_scores where event = 'UJI-1';
   ```

**Cek dari komputer (opsional, untuk developer):**
```bash
npx vercel link
```
```bash
npx vercel env pull .env.local
```
```bash
npm run db:check
```
Hasilnya harus tiga centang ✓: baca, tulis, dan pengunjung tidak bisa menghapus. `db:check` meninggalkan satu baris uji di acara `CEK-KONEKSI`; hapus dengan `delete from public.asg_scores where event = 'CEK-KONEKSI';`.

---

## Masalah umum

| Gejala | Penyebab | Solusi |
|---|---|---|
| Masih tertulis "Mode lokal" | Variabel belum terisi saat build | Cek nama variabel (huruf besar, tanpa spasi), lalu **Redeploy** tanpa cache |
| "Skor gagal terkirim" di HP peserta | Tabel belum dibuat, atau project Supabase sedang dijeda | Jalankan Langkah 2. Di dashboard Supabase, klik **Restore/Resume** bila project dijeda |
| Error `401` / `Invalid API key` | Key salah salin atau terpotong | Salin ulang key dari Supabase, simpan, lalu Redeploy |
| Error `404` / `relation "asg_scores" does not exist` | SQL belum dijalankan di project yang benar | Pastikan Project URL dan SQL Editor berasal dari project yang sama |
| "Terlalu banyak kiriman dari perangkat ini" | Rem anti-spam (10 kiriman / 10 menit) | Normal untuk uji coba berulang. Tunggu 10 menit |
| Skor muncul di Preview tapi tidak di domain utama | Variabel hanya dicentang untuk Preview | Centang **Production** juga, lalu Redeploy |

---

## Hal penting menjelang acara
- **Project Supabase gratis dijeda otomatis setelah 7 hari tanpa aktivitas.** Buka dashboard Supabase dan uji `/acara/` **1–2 hari sebelum acara**.
- Kode acara berbeda = papan berbeda. Pakai kode unik per acara, misalnya `HIPMI-RAKER5`.
- Kalau ada nama yang tidak pantas, pakai tombol **Moderasi** di layar ranking (hanya menyembunyikan di laptop itu). Bisa juga hapus permanen di SQL Editor:
  ```sql
  delete from public.asg_scores where event = 'HIPMI-RAKER5' and name = 'nama';
  ```
- Bersihkan data lama secara berkala:
  ```sql
  delete from public.asg_scores where created_at < now() - interval '6 months';
  ```
- Kunci publik (publishable/anon key) memang terlihat di browser; ini normal. Database hanya mengizinkan baca dan tambah, tetapi orang yang paham teknis tetap bisa mengirim skor palsu. **Untuk lomba berhadiah, cek hasil di layar HP pemenang** sebelum hadiah diberikan.
