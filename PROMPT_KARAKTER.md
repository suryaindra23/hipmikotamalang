# Prompt Ilustrasi: 6 Karakter Penipu (Scam Call Simulator)

Prompt ditulis dalam bahasa Inggris karena hasilnya biasanya lebih konsisten di Midjourney, Leonardo, DALL·E, Ideogram, maupun Bing Image Creator. Gayanya disamakan dengan ilustrasi Pak Hudiyanto dan Pak Farid: 3D stylized, pencahayaan hangat, potret full-body, dan latar interior yang di-blur.

## Aturan penting (berlaku untuk semua karakter)
- **Fiktif.** Wajah tidak boleh mirip tokoh atau selebritas sungguhan.
- **Tanpa logo atau merek asli.** Jangan ada logo bank, OJK, ekspedisi, atau aplikasi. ID card dan seragam harus generik, tanpa tulisan yang terbaca.
- **Bedakan dari pemandu.** Jangan pakai kemeja putih PDH ala pegawai OJK seperti Pak Hudiyanto dan Pak Farid, supaya pemain tidak bingung siapa yang resmi.
- **Ramah tapi mencurigakan, bukan seram.** Penipu sungguhan terdengar sopan dan meyakinkan. Kecurigaannya cukup terlihat lewat detail kecil (senyum yang terlalu manis, mata melirik, ponsel kedua di tangan).
- **Ukuran output:** rasio **2:3** (portrait), minimal 1024×1536. Wajah ada di sepertiga atas gambar, supaya gampang di-crop jadi avatar bulat.

---

## Blok gaya (tempel di awal setiap prompt)

```
3D stylized animated character render, feature-film animation quality, Indonesian person,
soft cinematic lighting, warm color grading, expressive large eyes, detailed skin and fabric
textures, full body standing pose, centered, shallow depth of field with blurred background,
portrait orientation 2:3, clean composition, no text, no logos
```

## Negative prompt (kalau tool-nya mendukung)

```
real brand logos, bank logos, readable text, watermark, signature, celebrity likeness,
realistic photo, horror, gore, weapon, deformed hands, extra fingers, cropped head,
white government uniform shirt
```

> Midjourney: tambahkan `--ar 2:3 --style raw --no logos, text, watermark` di akhir prompt.

---

## 1. Rina: "CS Bank" (fake call, minta OTP)
**File:** `assets/char/rina.jpg` · **Warna aksen:** biru `#4ea8de`, navy `#1d3557`

```
[BLOK GAYA], a friendly-looking Indonesian woman in her late 20s with long dark hair,
wearing a generic navy blue call-center blazer and a black headset with microphone,
sitting at a small cheap desk in a dim rented room that is pretending to be an office,
a printed fake "customer service" backdrop taped to the wall behind her,
two smartphones and a notebook with scribbled phone numbers on the desk,
she smiles politely while glancing sideways at a script on her screen,
subtle hint that the office is fake
```

## 2. Bayu: "Kurir Paket" (file .APK)
**File:** `assets/char/bayu.jpg` · **Warna aksen:** oranye `#f4a261`, merah bata `#e76f51`

```
[BLOK GAYA], a young Indonesian man in his early 20s wearing a generic orange courier
jacket and red cap without any brand logo, holding a smartphone toward the viewer
showing a chat bubble with a file attachment icon, a few unlabeled cardboard boxes
stacked beside him, standing in a narrow alley at dusk, cheerful but slightly
impatient expression, one eyebrow raised, motorbike helmet hanging on his arm
```

## 3. "Dimas": Suara mirip anakmu (deepfake AI)
**File:** `assets/char/dimas.jpg` · **Warna aksen:** ungu `#9d4edd`, indigo `#3a0ca3`

```
[BLOK GAYA], a teenage Indonesian boy around 19 years old with messy hair, wearing a
purple hoodie, looking worried and pleading, holding a phone to his ear,
but half of his body subtly dissolves into glowing digital pixels and audio waveform
lines in cyan and magenta, revealing he is an AI-generated clone,
dark bedroom background lit by a computer monitor showing a voice-waveform editor,
eerie but not scary
```

## 4. Coach Kevin: "Mentor Investasi" (investasi bodong)
**File:** `assets/char/kevin.jpg` · **Warna aksen:** teal `#2a9d8f`, hijau tua `#264653`

```
[BLOK GAYA], a flashy Indonesian man in his early 30s with slicked-back hair and
stylish glasses, wearing a teal blazer over a black t-shirt, a shiny watch and a
gold-colored chain, confident wide salesman smile, one hand giving a thumbs up,
the other holding a phone showing a green upward chart, standing in front of a
rented luxury car and a ring light, background slightly fake-looking like a
social-media photo set
```

## 5. Bang Rudi: "Debt Collector" pinjol ilegal
**File:** `assets/char/bang_rudi.jpg` · **Warna aksen:** abu `#6c757d`, hitam `#212529`

```
[BLOK GAYA], a stocky intimidating Indonesian man in his late 30s with a buzz cut,
wearing a black jacket over a dark grey t-shirt, arms crossed while holding a
smartphone, frowning stare, sitting in a cramped back room full of cheap phones on
charging racks and a whiteboard with crossed-out names (unreadable), harsh
fluorescent lighting, menacing but cartoonish, not violent
```

## 6. "Pak Hendra": Petugas Pemulihan Dana palsu
**File:** `assets/char/pak_hendra.jpg` · **Warna aksen:** navy `#0b2545`, oranye `#f4a261`

```
[BLOK GAYA], a calm, trustworthy-looking Indonesian man in his late 40s with neatly
combed greying side-parted hair, wearing a dark navy suit and tie with a generic
lanyard ID card that has no readable text and no real logo, holding a folder with
an official-looking but blank stamped letter, gentle reassuring smile,
sitting in a small rented co-working cubicle that tries to look like a government
office, a laptop with a fake "case status" page (unreadable), something slightly
off: a cheap plastic nameplate and a second hidden phone in his pocket
```

---

## 7. Sinta: "Asisten Dr. Ratna" (deepfake tokoh publik)
**File:** `assets/char/sinta.jpg` · **Warna aksen:** pink `#ff8fab`, ungu `#5a189a`

```
[BLOK GAYA], a polished Indonesian woman in her late 20s with long dark hair, wearing a
purple blouse, holding a tablet that shows a paused video of a smiling middle-aged woman
economist whose face has subtle digital seams and pixel glitches (AI deepfake, fictional
person, not resembling anyone real), sitting in a small room with a ring light and a
green screen behind her, professional friendly smile that feels rehearsed
```

## 8. Tari: "HRD Rekrutmen" (lowongan kerja palsu / task scam)
**File:** `assets/char/tari.jpg` · **Warna aksen:** hijau mint `#80ed99`, teal `#38a3a5`

```
[BLOK GAYA], a cheerful Indonesian woman in her mid 20s with hair in a bun, wearing a teal
cardigan and a call-center headset, holding a phone showing a chat with small money
notification bubbles and thumbs-up icons, a laptop with many identical video thumbnails
behind her, cramped shared room with several other phones on a desk, overly enthusiastic
recruiter smile
```

## 9. Yoga: "Admin Toko Online" (penipuan belanja di luar aplikasi)
**File:** `assets/char/yoga.jpg` · **Warna aksen:** kuning `#ffd166`, biru `#118ab2`

```
[BLOK GAYA], a young Indonesian man in his early 20s wearing a blue polo shirt and a cap
without any logo, holding up a smartphone box with a big unbranded "SALE -70%" sticker,
standing in front of a stack of empty boxes, phone in the other hand showing a chat,
salesy grin, slightly shifty eyes, small messy room pretending to be a warehouse
```

---

## (Opsional) Varian "Kedok Terbongkar"
Varian ini untuk layar hasil saat pemain berhasil lolos. Pakai prompt yang sama, lalu tambahkan di akhir:

```
same character, same outfit, caught off guard, surprised and annoyed expression,
phone screen showing "call ended", dramatic red rim light, a subtle red warning
glow in the background
```
**Nama file:** `assets/char/<nama>-terbongkar.jpg`

---

## Setelah gambar jadi
1. Simpan dengan nama file di atas ke folder `assets/char/`, atau kirim saja ke saya.
2. Saya akan meng-crop wajahnya jadi avatar bulat 512×512 (seperti avatar Pak Hudiyanto dan Pak Farid), lalu mengisi `image:` di `game/characters.js`. Gambarnya otomatis dipakai di landing page (section game) dan di semua layar game.
3. Supaya keenam karakter konsisten, buat semuanya di tool yang sama, dan kalau bisa pakai seed atau style reference yang sama. Di Midjourney: `--sref <URL gambar Pak Hudiyanto>`.
