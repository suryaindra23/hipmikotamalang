/*
 * DAFTAR KARAKTER: Scam Call Simulator
 * ------------------------------------------------------------
 * Untuk mengganti avatar placeholder dengan ilustrasi final:
 *   isi `image` dengan path gambar, misal: image: "assets/char/rina.png"
 *   (disarankan PNG/WebP persegi, min. 512x512, latar transparan).
 * Kalau `image` kosong, avatar SVG sederhana di bawah yang dipakai.
 *
 * Field avatar SVG: skin, hair, shirt, accessory ('headset' | 'cap' | 'tie' | 'glasses' | 'badge' | 'none')
 */
export const CHARACTERS = {
  rina: {
    name: "Rina",
    role: "\"CS Bank\"",
    displayNumber: "+62 21-5099-xxxx",
    callerTag: "Mengaku: Call Center Bank",
    voice: { pitch: 1.15, rate: 1.05 },
    image: "",
    avatar: { bg: "#4ea8de", skin: "#f1c27d", hair: "#2b1d14", shirt: "#1d3557", accessory: "headset", hairStyle: "long" }
  },
  bayu: {
    name: "Bayu",
    role: "\"Kurir Paket\"",
    displayNumber: "+62 812-7xxx-1190",
    callerTag: "Nomor tidak dikenal",
    voice: { pitch: 0.95, rate: 1.1 },
    image: "",
    avatar: { bg: "#f4a261", skin: "#c68642", hair: "#1b1b1b", shirt: "#e76f51", accessory: "cap", hairStyle: "short" }
  },
  dimas: {
    name: "\"Dimas\"",
    role: "Suara mirip anakmu",
    displayNumber: "+62 857-xxxx-0021",
    callerTag: "Nomor baru · \"Ini Dimas, Bu\"",
    voice: { pitch: 1.05, rate: 1.2 },
    image: "",
    avatar: { bg: "#9d4edd", skin: "#e0ac69", hair: "#3d2b1f", shirt: "#3a0ca3", accessory: "none", hairStyle: "messy", glitch: true }
  },
  kevin: {
    name: "Coach Kevin",
    role: "\"Mentor Investasi\"",
    displayNumber: "+62 878-xxxx-8888",
    callerTag: "Grup WA: Cuan Bareng 💎",
    voice: { pitch: 1.0, rate: 1.15 },
    image: "",
    avatar: { bg: "#2a9d8f", skin: "#f1c27d", hair: "#111", shirt: "#264653", accessory: "glasses", hairStyle: "slick" }
  },
  bang_rudi: {
    name: "Bang Rudi",
    role: "\"Debt Collector\" Pinjol Ilegal",
    displayNumber: "+62 831-xxxx-4410",
    callerTag: "Penagihan · DanaKilat99",
    voice: { pitch: 0.75, rate: 1.0 },
    image: "",
    avatar: { bg: "#6c757d", skin: "#a0522d", hair: "#000", shirt: "#212529", accessory: "none", hairStyle: "buzz" }
  },
  pak_hendra: {
    name: "\"Pak Hendra\"",
    role: "Mengaku Petugas Pemulihan Dana",
    displayNumber: "+62 811-xxxx-1570",
    callerTag: "Mengaku: Tim Pemulihan Dana",
    voice: { pitch: 0.9, rate: 0.95 },
    image: "",
    avatar: { bg: "#0b2545", skin: "#e0ac69", hair: "#555", shirt: "#ffffff", accessory: "badge", hairStyle: "side" }
  },
  sinta: {
    name: "Sinta",
    role: "\"Asisten Dr. Ratna\"",
    displayNumber: "+62 813-xxxx-7720",
    callerTag: "Mengaku: Asisten Dr. Ratna",
    voice: { pitch: 1.2, rate: 1.05 },
    image: "",
    avatar: { bg: "#ff8fab", skin: "#f1c27d", hair: "#3d2b1f", shirt: "#5a189a", accessory: "none", hairStyle: "long" }
  },
  tari: {
    name: "Tari",
    role: "\"HRD Rekrutmen\"",
    displayNumber: "+62 856-xxxx-3301",
    callerTag: "Panggilan WhatsApp · Nomor tidak dikenal",
    voice: { pitch: 1.15, rate: 1.1 },
    image: "",
    avatar: { bg: "#80ed99", skin: "#c68642", hair: "#1b1b1b", shirt: "#38a3a5", accessory: "headset", hairStyle: "bun" }
  },
  yoga: {
    name: "Yoga",
    role: "\"Admin Toko Online\"",
    displayNumber: "+62 838-xxxx-5150",
    callerTag: "Panggilan WhatsApp · Mengaku admin toko",
    voice: { pitch: 1.0, rate: 1.15 },
    image: "",
    avatar: { bg: "#ffd166", skin: "#e0ac69", hair: "#2b1d14", shirt: "#118ab2", accessory: "cap", hairStyle: "short" }
  },

  dewi: {
    name: "Dewi",
    role: "\"Keuangan Supplier\"",
    displayNumber: "+62 815-xxxx-2290",
    callerTag: "Mengaku: Bagian keuangan supplier",
    voice: { pitch: 1.1, rate: 1.0 },
    image: "",
    avatar: { bg: "#c9ada7", skin: "#e0ac69", hair: "#2b1d14", shirt: "#4a4e69", accessory: "glasses", hairStyle: "long" }
  },
  arman: {
    name: "Arman",
    role: "\"Procurement Asing\"",
    displayNumber: "+65 8xxx-4471",
    callerTag: "Nomor luar negeri · Mengaku procurement",
    voice: { pitch: 0.9, rate: 1.05 },
    image: "",
    avatar: { bg: "#90e0ef", skin: "#f1c27d", hair: "#1b1b1b", shirt: "#023e8a", accessory: "tie", hairStyle: "slick" }
  },
  sari: {
    name: "Sari",
    role: "\"Konsultan Pembiayaan\"",
    displayNumber: "+62 852-xxxx-6612",
    callerTag: "Mengaku: Program modal UMKM",
    voice: { pitch: 1.15, rate: 1.1 },
    image: "",
    avatar: { bg: "#ffb703", skin: "#c68642", hair: "#3d2b1f", shirt: "#fb8500", accessory: "headset", hairStyle: "bun" }
  },

  /* ---- Pemandu (tokoh OJK): bukan penipu, jangan dipakai di peran penelepon ---- */
  hudiyanto: {
    name: "Pak Hudiyanto",
    short: "Pak Hudi",
    role: "Ketua Sekretariat Satgas PASTI · Direktur Departemen Pelindungan Konsumen OJK",
    voice: { pitch: 0.95, rate: 1.0 },
    image: "assets/char/hudiyanto.jpg",
    full: "assets/char/hudiyanto-full.jpg",
    avatar: { bg: "#e63946", skin: "#e0ac69", hair: "#1b1b1b", shirt: "#ffffff", accessory: "glasses", hairStyle: "side" }
  },
  farid: {
    name: "Pak Farid Falatehan",
    short: "Pak Farid",
    role: "Kepala OJK Malang",
    voice: { pitch: 0.9, rate: 0.95 },
    image: "assets/char/farid.jpg",
    full: "assets/char/farid-full.jpg",
    avatar: { bg: "#0b2545", skin: "#e0ac69", hair: "#1b1b1b", shirt: "#ffffff", accessory: "none", hairStyle: "buzz" }
  }
};
/* Pemandu utama game (host) */
CHARACTERS.agen = CHARACTERS.hudiyanto;

/* Render avatar as inline SVG string (placeholder until art is ready) */
export function renderAvatar(id, size) {
  var c = CHARACTERS[id];
  size = size || 120;
  if (!c) return "";
  var label = c.name.replace(/"/g, "");
  if (c.image) {
    // If the illustration fails to load, fall back to the SVG placeholder so no broken image shows.
    var fallback = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(avatarSVG(id, size)).replace(/'/g, "%27");
    return '<img src="' + assetBase() + c.image + '" alt="' + label + '" width="' + size + '" height="' + size +
      '" onerror="this.onerror=null;this.src=\'' + fallback + '\'"' +
      ' style="width:' + size + 'px;height:' + size + 'px;border-radius:50%;object-fit:cover;display:block;flex-shrink:0">';
  }
  return avatarSVG(id, size);
};

export function avatarSVG(id, size) {
  var c = CHARACTERS[id];
  var a = c.avatar;
  var hair = {
    long: '<path d="M30 52c0-22 14-34 30-34s30 12 30 34v34H78V54H42v32H30z" fill="' + a.hair + '"/>',
    short: '<path d="M34 50c0-18 12-28 26-28s26 10 26 28c-6-6-16-9-26-9s-20 3-26 9z" fill="' + a.hair + '"/>',
    messy: '<path d="M32 50c-2-20 12-30 28-30s30 10 28 30l-6-8-6 6-6-8-6 7-6-8-6 7-6-6z" fill="' + a.hair + '"/>',
    slick: '<path d="M34 48c0-16 12-26 26-26s26 8 26 22c-10-8-30-10-52 4z" fill="' + a.hair + '"/>',
    buzz: '<path d="M36 46c0-14 11-22 24-22s24 8 24 22c-8-4-16-6-24-6s-16 2-24 6z" fill="' + a.hair + '"/>',
    side: '<path d="M34 50c0-18 12-28 26-28s26 10 26 26c-4-2-8-8-10-14-10 8-28 12-42 16z" fill="' + a.hair + '"/>',
    bun: '<circle cx="60" cy="20" r="10" fill="' + a.hair + '"/><path d="M34 50c0-18 12-28 26-28s26 10 26 28c-6-6-16-9-26-9s-20 3-26 9z" fill="' + a.hair + '"/>'
  }[a.hairStyle || "short"];
  var acc = {
    headset: '<path d="M33 56a27 27 0 0 1 54 0" stroke="#222" stroke-width="4" fill="none"/><rect x="28" y="52" width="9" height="16" rx="4" fill="#222"/><rect x="83" y="52" width="9" height="16" rx="4" fill="#222"/><path d="M33 68c2 10 10 14 18 14" stroke="#222" stroke-width="3" fill="none"/><circle cx="52" cy="82" r="3" fill="#222"/>',
    cap: '<path d="M32 46c2-16 14-24 28-24s26 8 28 24z" fill="#e63946"/><rect x="56" y="42" width="40" height="6" rx="3" fill="#c1121f"/>',
    glasses: '<g stroke="#111" stroke-width="2.5" fill="rgba(255,255,255,.25)"><rect x="40" y="54" width="16" height="11" rx="3"/><rect x="64" y="54" width="16" height="11" rx="3"/><path d="M56 59h8"/></g>',
    badge: '<rect x="68" y="96" width="14" height="10" rx="2" fill="#f4a261"/>',
    tie: '<path d="M60 92l-5 6 5 18 5-18z" fill="#e63946"/>',
    none: ""
  }[a.accessory || "none"];
  var uid = "cl-" + id + "-" + (++avUid);
  var glitch = a.glitch
    ? '<g opacity=".55"><rect x="20" y="58" width="80" height="3" fill="#00f5d4"/><rect x="26" y="74" width="68" height="2" fill="#f15bb5"/></g>'
    : "";
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="' + size + '" height="' + size + '" role="img" aria-label="' + c.name.replace(/"/g, "") + '">' +
    '<circle cx="60" cy="60" r="60" fill="' + a.bg + '"/>' +
    '<clipPath id="' + uid + '"><circle cx="60" cy="60" r="60"/></clipPath>' +
    '<g clip-path="url(#' + uid + ')">' +
    '<path d="M22 120c2-20 18-30 38-30s36 10 38 30z" fill="' + a.shirt + '"/>' +
    '<rect x="53" y="78" width="14" height="14" fill="' + a.skin + '"/>' +
    '<ellipse cx="60" cy="58" rx="24" ry="27" fill="' + a.skin + '"/>' +
    hair +
    '<circle cx="51" cy="60" r="2.6" fill="#1b1b1b"/><circle cx="69" cy="60" r="2.6" fill="#1b1b1b"/>' +
    '<path d="M53 72q7 5 14 0" stroke="#7a3e2b" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    acc + glitch +
    "</g></svg>"
  );
};

/* Shared by build-time (Astro) and browser rendering */
let avUid = 0;
function assetBase() {
  return (typeof window !== "undefined" && window.ASSET_BASE) || "/";
}
