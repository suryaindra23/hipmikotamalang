/*
 * PENCATATAN ANONIM: Scam Call Simulator
 * ------------------------------------------------------------
 * Tidak ada data pribadi: tanpa nama, nomor, email, atau lokasi.
 * Yang dicatat hanya kejadian permainan (skenario, menang/kalah, red flag mana
 * yang ditemukan/terlewat, pemakaian petunjuk, klik kanal lapor) plus kelompok
 * usia yang DIISI SUKARELA.
 *
 * Default: disimpan di perangkat ini saja (localStorage), dibaca dashboard.html.
 * Untuk mengumpulkan data SEMUA pemain, isi ENDPOINT dengan URL server/form
 * yang menerima POST JSON (misalnya Google Apps Script, Supabase, atau API OJK).
 * Setiap event lalu dikirim dengan navigator.sendBeacon.
 */
(function () {
  "use strict";
  var ENDPOINT = null; // contoh: "https://script.google.com/macros/s/XXXX/exec"
  var KEY = "pasti_events", MAX = 3000;

  function session() {
    try {
      var s = sessionStorage.getItem("pasti_sid");
      if (!s) { s = Math.random().toString(36).slice(2, 10); sessionStorage.setItem("pasti_sid", s); }
      return s;
    } catch (e) { return "nosession"; }
  }
  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX))); } catch (e) { /* storage full or blocked */ }
  }
  function age() { try { return localStorage.getItem("pasti_age") || ""; } catch (e) { return ""; } }

  window.PastiAnalytics = {
    track: function (type, data) {
      var ev = { t: type, at: Date.now(), sid: session(), age: age() };
      if (data) Object.keys(data).forEach(function (k) { ev[k] = data[k]; });
      var list = read(); list.push(ev); write(list);
      if (ENDPOINT && navigator.sendBeacon) {
        try { navigator.sendBeacon(ENDPOINT, new Blob([JSON.stringify(ev)], { type: "application/json" })); } catch (e) {}
      }
    },
    all: read,
    clear: function () { try { localStorage.removeItem(KEY); } catch (e) {} },
    setAge: function (v) { try { v ? localStorage.setItem("pasti_age", v) : localStorage.removeItem("pasti_age"); } catch (e) {} },
    getAge: age,
    remote: function () { return !!ENDPOINT; }
  };
})();

export default window.PastiAnalytics;
