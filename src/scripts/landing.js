// Landing page interactions. Roster and service cards are rendered at build time by Astro.
import "./globals.js";
import "./analytics.js";

(function () {
  var $ = function (id) { return document.getElementById(id); };

  /* Hero phone */
  if ($("heroDecline")) $("heroDecline").addEventListener("click", function () {
    $("heroPhone").classList.add("quiet");
    $("phoneMsg").innerHTML = "<strong>Refleks bagus.</strong> Nomor asing yang mengaku bank? Tolak, lalu telepon balik lewat nomor di kartumu. Mau tahu skrip yang biasa mereka pakai? Tekan Angkat.";
  });

  /* Anonymous count of clicks to official reporting channels and the game */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || !window.PastiAnalytics) return;
    var h = a.getAttribute("href"), to =
      h.indexOf("iasc.ojk") > -1 ? "iasc" : h.indexOf("sipasti.ojk") > -1 ? "sipasti" :
      h.indexOf("tel:157") === 0 ? "tel157" : h.indexOf("/game/") === 0 ? "game" : null;
    if (to) window.PastiAnalytics.track("cta", { to: to, from: "landing" });
  });

  /* Larger text (for older readers); remembered on this device only */
  var tb = $("textBtn");
  function setBig(on) {
    document.documentElement.classList.toggle("big-text", on);
    tb.setAttribute("aria-pressed", String(on));
    tb.title = on ? "Kembalikan ukuran teks" : "Perbesar ukuran teks";
    try { localStorage.setItem("pasti_bigtext", on ? "1" : "0"); } catch (e) {}
  }
  try { if (localStorage.getItem("pasti_bigtext") === "1") setBig(true); } catch (e) {}
  tb.addEventListener("click", function () { setBig(!document.documentElement.classList.contains("big-text")); });

  /* Mobile menu */
  var menuBtn = $("menuBtn"), links = $("navLinks");
  function closeMenu() { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.textContent = "Menu"; }
  menuBtn.addEventListener("click", function () {
    var open = !links.classList.contains("open");
    links.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Tutup" : "Menu";
  });
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && links.classList.contains("open")) { closeMenu(); menuBtn.focus(); } });

  /* Kronologi builder: client-side only, nothing leaves the browser */
  var kf = $("kronForm");
  function val(id) { return $(id).value.trim(); }
  if (kf) kf.addEventListener("submit", function (e) {
    e.preventDefault();
    var need = [["kWaktu", "tanggal & jam"], ["kNominal", "total uang"], ["kRek", "rekening tujuan"], ["kCerita", "apa yang terjadi"]];
    var missing = need.filter(function (n) { var el = $(n[0]); var bad = !el.value.trim(); el.setAttribute("aria-invalid", String(bad)); return bad; });
    if (missing.length) {
      $("kronErr").textContent = "Lengkapi dulu: " + missing.map(function (m) { return m[1]; }).join(", ") + ".";
      $(missing[0][0]).focus();
      return;
    }
    $("kronErr").textContent = "";
    var d = new Date(val("kWaktu"));
    var when = isNaN(d) ? val("kWaktu") : d.toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" });
    var n = parseInt(val("kNominal").replace(/\D/g, ""), 10);
    var nominal = isNaN(n) ? val("kNominal") : "Rp" + n.toLocaleString("id-ID");
    var lines = [
      "KRONOLOGI KEJADIAN",
      "Waktu kejadian: " + when,
      "Pelaku menghubungi lewat: " + $("kKanal").value + (val("kKontak") ? " (" + val("kKontak") + ")" : ""),
      "",
      "Ringkasan kejadian:",
      val("kCerita"),
      "",
      "Transaksi:",
      "- Total yang ditransfer: " + nominal,
      "- Rekening tujuan: " + (val("kBank") ? val("kBank") + ", " : "") + val("kRek"),
      "",
      "Bukti terlampir: bukti transfer/mutasi, tangkapan layar percakapan, nomor/akun pelaku."
    ];
    $("kronText").value = lines.join("\n");
    $("kronOut").hidden = false;
    $("kronText").focus();
  });
  if (kf) kf.addEventListener("reset", function () {
    $("kronOut").hidden = true; $("kronErr").textContent = "";
    kf.querySelectorAll("[aria-invalid]").forEach(function (el) { el.removeAttribute("aria-invalid"); });
  });
  if ($("kronCopy")) $("kronCopy").addEventListener("click", function () {
    var v = $("kronText").value;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(v).then(function () { say("Kronologi tersalin. Tempel di formulir IASC."); }, function () { $("kronText").select(); say("Gagal menyalin otomatis. Teks sudah dipilih, salin manual."); });
    } else { $("kronText").select(); say("Teks sudah dipilih, salin manual."); }
  });

  /* Evidence checklist */
  var evs = document.querySelectorAll(".ev");
  function count() {
    var n = 0; evs.forEach(function (e) { if (e.checked) n++; });
    var el = $("evCount");
    el.textContent = n === evs.length ? "Semua siap. Lanjutkan lapor lewat kanal resmi di bawah." : n + " dari " + evs.length + " siap";
    el.classList.toggle("done", n === evs.length);
  }
  evs.forEach(function (e) { e.addEventListener("change", count); });

  /* Copy buttons */
  var toast = $("toast"), tt;
  function say(msg) { toast.textContent = msg; toast.hidden = false; clearTimeout(tt); tt = setTimeout(function () { toast.hidden = true; }, 2200); }
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-copy");
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(v).then(function () { say("Tersalin: " + v); }, function () { say("Gagal menyalin. Catat manual: " + v); });
      } else { say("Salin manual: " + v); }
    });
  });

  /* Reveal per block */
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add("in"); }); }
})();
