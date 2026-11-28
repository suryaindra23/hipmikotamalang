// HIPMI Kota Malang pages: shared navbar, plus page-specific parts (each guarded, since
// the home page and sub-pages carry different sections).
import "./analytics.js";

const $ = (id) => document.getElementById(id);

/* Mobile menu */
const menuBtn = $("menuBtn"), links = $("navLinks");
function closeMenu() { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.textContent = "Menu"; }
menuBtn.addEventListener("click", () => {
  const open = !links.classList.contains("open");
  links.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Tutup" : "Menu";
});
links.addEventListener("click", (e) => { if (e.target.closest("a")) { closeMenu(); closeDd(); } });

/* "Latihan Anti-Scam" dropdown */
const ddBtn = $("ddBtn"), ddPanel = $("ddPanel"), dd = $("ddLatihan");
function closeDd() { ddPanel.hidden = true; ddBtn.setAttribute("aria-expanded", "false"); }
ddBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = ddPanel.hidden;
  ddPanel.hidden = !open;
  ddBtn.setAttribute("aria-expanded", String(open));
  if (open) { const first = ddPanel.querySelector("a"); if (first) first.focus(); }
});
document.addEventListener("click", (e) => { if (!ddPanel.hidden && !dd.contains(e.target)) closeDd(); });

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!ddPanel.hidden) { closeDd(); ddBtn.focus(); return; }
  if (links.classList.contains("open")) { closeMenu(); menuBtn.focus(); }
});

/* Highlight slideshow: manual only (no autoplay), arrow keys work when focus is inside */
const slides = document.querySelectorAll("#hl .slide");
let cur = 0;
function showSlide(i) {
  cur = (i + slides.length) % slides.length;
  slides.forEach((s, k) => { s.hidden = k !== cur; });
  $("hlCount").textContent = (cur + 1) + " / " + slides.length;
}
if (slides.length) {
  $("hlPrev").addEventListener("click", () => showSlide(cur - 1));
  $("hlNext").addEventListener("click", () => showSlide(cur + 1));
  $("hl").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") showSlide(cur - 1);
    if (e.key === "ArrowRight") showSlide(cur + 1);
  });
  // swipe on touch screens
  let x0 = null;
  $("hl").addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  $("hl").addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) showSlide(cur + (dx < 0 ? 1 : -1));
  });
}

/* Program rail: previous / next scroll one card */
const rail = $("rail");
if (rail) {
function step(dir) {
  const card = rail.querySelector(".prog");
  const gap = parseFloat(getComputedStyle(rail).columnGap) || 24;
  rail.scrollBy({ left: dir * ((card ? card.getBoundingClientRect().width : 260) + gap), behavior: "smooth" });
}
$("railPrev").addEventListener("click", () => step(-1));
$("railNext").addEventListener("click", () => step(1));
function railButtons() {
  $("railPrev").disabled = rail.scrollLeft <= 2;
  $("railNext").disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
}
rail.addEventListener("scroll", railButtons, { passive: true });
window.addEventListener("resize", railButtons);
railButtons();
}

/* Agenda category filter */
const tabs = document.querySelectorAll(".tab");
tabs.forEach((t) => t.addEventListener("click", () => {
  tabs.forEach((x) => x.setAttribute("aria-pressed", String(x === t)));
  const cat = t.dataset.cat;
  let shown = 0;
  document.querySelectorAll("#agendaList .ev").forEach((ev) => {
    const on = cat === "semua" || ev.dataset.cat === cat;
    ev.hidden = !on; if (on) shown++;
  });
  $("agendaEmpty").hidden = shown > 0;
}));

/* Directory search + category chips */
const chips = document.querySelectorAll(".chip"), search = $("dirSearch");
let dirCat = "Semua";
function filterDir() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll("#dirList .biz").forEach((b) => {
    const on = (dirCat === "Semua" || b.dataset.cat === dirCat) && (!q || b.dataset.q.includes(q));
    b.hidden = !on; if (on) shown++;
  });
  $("dirEmpty").hidden = shown > 0;
}
chips.forEach((c) => c.addEventListener("click", () => {
  chips.forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
  dirCat = c.dataset.cat; filterDir();
}));
if (search) search.addEventListener("input", filterDir);

/* SOP readiness score: local only, nothing is stored or sent */
const boxes = document.querySelectorAll(".sop-cb");
function score() {
  const n = [...boxes].filter((b) => b.checked).length, t = boxes.length;
  $("sopScore").textContent = n + "/" + t;
  $("sopBar").style.width = (n / t * 100) + "%";
  const [title, text] =
    n === t ? ["Usahamu siap", "Semua kebiasaan sudah berjalan. Pastikan karyawan baru juga ikut berlatih."] :
    n >= 6 ? ["Hampir siap", "Tinggal sedikit lagi. Kebiasaan yang belum dicentang adalah celah yang paling mungkin dipakai penipu."] :
    n >= 3 ? ["Masih ada celah", "Beberapa pintu masih terbuka. Mulai dari verifikasi rekening dan aturan dua orang untuk transfer besar."] :
    n > 0 ? ["Rawan", "Usahamu mudah jadi sasaran. Ajak tim bermain simulator dan terapkan SOP satu per satu."] :
    ["Seberapa siap usahamu?", "Centang kebiasaan yang sudah berjalan di usahamu. Hasilnya hanya tampil di perangkat ini."];
  $("sopTitle").textContent = title;
  $("sopText").textContent = text;
}
boxes.forEach((b) => b.addEventListener("change", score));
if (boxes.length) $("sopReset").addEventListener("click", () => { boxes.forEach((b) => { b.checked = false; }); score(); boxes[0].focus(); });

/* Leadership: the 14 bidang/dewan are folded behind one button */
const bidangList = $("bidangList"), bidangToggle = $("bidangToggle");
if (bidangToggle) bidangToggle.addEventListener("click", () => {
  const open = bidangList.hidden;
  bidangList.hidden = !open;
  bidangToggle.setAttribute("aria-expanded", String(open));
  bidangToggle.textContent = open ? "Sembunyikan bidang" : "Lihat semua bidang";
});

/* SOP checklist is folded by default to keep the page short */
const sopList = $("sopList"), sopToggle = $("sopToggle");
if (sopList) {
function setSop(open, focus) {
  sopList.hidden = !open;
  $("sopReset").hidden = !open;
  sopToggle.setAttribute("aria-expanded", String(open));
  sopToggle.textContent = open ? "Tutup daftar" : "Mulai cek " + boxes.length + " kebiasaan";
  if (open && focus) boxes[0].focus({ preventScroll: true });
}
sopToggle.addEventListener("click", () => setSop(sopList.hidden, true));
// Opening via the "SOP Usaha" nav link (or a shared #sop link) unfolds the list
function openFromHash() { if (location.hash === "#sop") setSop(true, false); }
window.addEventListener("hashchange", openFromHash);
document.querySelectorAll('a[href="#sop"]').forEach((a) => a.addEventListener("click", () => setSop(true, false)));
openFromHash();
}

/* Anonymous count of clicks to the game and official reporting channels */
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("a[href]");
  if (!a || !window.PastiAnalytics) return;
  const h = a.getAttribute("href");
  const to = h.includes("iasc.ojk") ? "iasc" : h.includes("sipasti.ojk") ? "sipasti" : h.startsWith("tel:157") ? "tel157" : h.startsWith("/game/") ? "game" : null;
  if (to) window.PastiAnalytics.track("cta", { to, from: "hipmi" });
});

/* Reveal per block */
const els = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  els.forEach((el) => io.observe(el));
} else { els.forEach((el) => el.classList.add("in")); }
