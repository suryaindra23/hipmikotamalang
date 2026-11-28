/*
 * LAYANAN PENDAMPINGAN KORBAN
 * Isi field bertanda null saat data dari mitra sudah dikonfirmasi.
 * contact.href: "https://wa.me/62xxxxxxxxxx", "mailto:...", atau link booking.
 * Selama contact.href null, tombol tampil nonaktif dengan label "Segera tersedia".
 */
export const SERVICES = [
  {
    id: "hukum",
    title: "Konsultasi Hukum",
    provider: "Kavacha Law Firm",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 21h10M5 7h14M12 5l-1-2h2z"/><path d="M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/></svg>',
    intro: "Untuk korban yang perlu memahami langkah hukum setelah tertipu.",
    topics: [
      "Membuat laporan polisi dan menyusun kronologi kejadian",
      "Menghadapi ancaman dan penyebaran data oleh pinjol ilegal",
      "Peluang menuntut kembali dana yang hilang"
    ],
    details: { jadwal: null, biaya: null, cara: null },
    contact: { href: null, label: "Hubungi Kavacha Law Firm" }
  },
  {
    id: "psikolog",
    title: "Konsultasi Psikolog",
    provider: null,
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M12 15.5s-3.5-2-3.5-4.3A1.9 1.9 0 0 1 12 10a1.9 1.9 0 0 1 3.5 1.2c0 2.3-3.5 4.3-3.5 4.3z"/></svg>',
    intro: "Untuk korban yang merasa cemas, malu, atau terus menyalahkan diri setelah tertipu.",
    topics: [
      "Mengelola rasa cemas, marah, dan malu",
      "Memulihkan kepercayaan diri setelah kehilangan uang",
      "Pendampingan untuk keluarga korban"
    ],
    details: { jadwal: null, biaya: null, cara: null },
    contact: { href: null, label: "Jadwalkan konsultasi" },
    urgent: "Kalau kamu atau orang terdekat berpikir untuk menyakiti diri sendiri, segera hubungi nomor darurat 112."
  }
];

export const SERVICE_LABELS = { jadwal: "Jadwal", biaya: "Biaya", cara: "Cara konsultasi" };
