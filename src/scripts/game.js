(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var SC = window.SCENARIOS, CH = window.CHARACTERS, GD = window.GUIDES;
  /* ?pack=usaha plays only the scenarios tagged for that audience (e.g. the HIPMI Malang page) */
  var PACK = new URLSearchParams(location.search).get("pack");
  if (SC && PACK) {
    var packed = SC.filter(function (s) { return (s.packs || []).indexOf(PACK) > -1; });
    if (packed.length) SC = packed; else PACK = null;
  }
  /* ?event=KODE (from the QR on /ranking/) sends the final score to that event's leaderboard */
  var BOARD = window.PastiBoard;
  var EVENT = BOARD ? BOARD.cleanEvent(new URLSearchParams(location.search).get("event")) : "";
  var PTS_FLAG = 10, PTS_WRONG = -5, PTS_WIN = 50, PTS_DECLINE = 5, PTS_HINT = -10;
  var SHOW_SERVICES_LINK = true; // links to /anti-scam-generation/layanan/

  function show(id) {
    document.querySelectorAll(".view").forEach(function (v) { v.classList.toggle("on", v.id === id); });
    var v = $(id), h = v && v.querySelector("h1, h2");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  // Error state: data files missing
  if (!SC || !SC.length || !CH || !GD || typeof window.renderAvatar !== "function") { show("v-error"); return; }

  var state = { idx: 0, results: {}, sound: true, voice: true, seenBrief: false, queue: null, t0: 0 };
  var cur = null, token = 0;

  /* ---------- language by age group (src/data/age-voice.js) ----------
   * Caller lines stay as written; every explanation adapts: remaja / dewasa / senior. */
  var AV = window.AGE_VOICE;
  var group = "dewasa";
  function AS() { return AV ? AV.AGE_SETTINGS[group] : { timerScale: 1, voiceRate: 1, reportTick: 2500 }; }
  function T(text) { return AV ? AV.adapt(text, group) : text; }
  /* Glossary chips for jargon in `text`, each term shown once per call */
  function glossHTML(text, seen) {
    if (!AV) return "";
    var items = AV.glossFor(text, group, seen);
    return items.map(function (g) { return '<span class="gloss"><b>' + esc(g.term) + "</b> " + esc(g.def) + "</span>"; }).join("");
  }
  var clockInt = null, pressureInt = null, ringCtx = null, ringInt = null;

  /* ---------- helpers ---------- */
  function rp(n) { return "Rp" + n.toLocaleString("id-ID"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function wait(ms, t) { return new Promise(function (res, rej) { setTimeout(function () { t === token ? res() : rej("stale"); }, ms); }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var FLAG = '<svg aria-hidden="true"><use href="#flag"/></svg>';

  function doneCount() { return Object.keys(state.results).length; }
  function totalScore() {
    var t = 0;
    Object.keys(state.results).forEach(function (k) { t += state.results[k].gained; });
    return t;
  }
  function liveScore() {
    var prev = cur && state.results[cur.i] ? state.results[cur.i].gained : 0;
    return totalScore() - prev + (cur ? cur.gained : 0);
  }
  function nextUnplayed(from) {
    for (var k = 1; k <= SC.length; k++) {
      var j = (from + k) % SC.length;
      if (!state.results[j]) return j;
    }
    return -1;
  }

  function addScore(d) {
    cur.gained += d;
    var chip = $("scoreChip");
    chip.textContent = liveScore();
    chip.classList.remove("bump", "drop");
    void chip.offsetWidth;
    chip.classList.add(d >= 0 ? "bump" : "drop");
  }

  /* ---------- audio ----------
   * Browsers start audio "suspended" until the player taps something (autoplay policy).
   * On a fresh domain (e.g. the Vercel deploy) that is strict, so we unlock both Web Audio
   * and speech on the first tap/key, and resume() again before every ring. */
  function audioCtx() {
    if (!ringCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ringCtx = new AC();
    }
    if (ringCtx.state === "suspended" && ringCtx.resume) ringCtx.resume().catch(function () {});
    return ringCtx;
  }
  var unlocked = false;
  function unlockAudio() {
    if (unlocked) return;
    unlocked = true;
    // iOS 17+: play through the silent switch, like a real call screen would
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    try {
      var ctx = audioCtx();
      if (ctx) { var b = ctx.createBuffer(1, 1, 22050), src = ctx.createBufferSource(); src.buffer = b; src.connect(ctx.destination); src.start(0); }
    } catch (e) {}
    // iOS Safari only lets speech start after one utterance spoken inside a tap
    try { if (canSpeak) { var u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } } catch (e) {}
    ["pointerdown", "touchend", "keydown"].forEach(function (ev) { document.removeEventListener(ev, unlockAudio, true); });
  }
  ["pointerdown", "touchend", "keydown"].forEach(function (ev) { document.addEventListener(ev, unlockAudio, true); });

  function startRing() {
    if (!state.sound) return;
    try {
      var ctx = audioCtx();
      if (!ctx) return;
      var beep = function () {
        if (ctx.state === "suspended") { ctx.resume().catch(function () {}); }
        [0, 0.18].forEach(function (off) {
          var o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + off;
          o.type = "sine"; o.frequency.value = 880;
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.15);
          o.connect(g); g.connect(ctx.destination);
          o.start(t0); o.stop(t0 + 0.16);
        });
      };
      stopRing(); beep(); ringInt = setInterval(beep, 1400);
    } catch (e) { /* audio unavailable: game still works silently */ }
  }
  function stopRing() { clearInterval(ringInt); ringInt = null; }

  var canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  /* Voices load asynchronously in Chrome; cache the Indonesian one when it arrives */
  var idVoice = null;
  function pickVoice() {
    try {
      var vs = speechSynthesis.getVoices();
      idVoice = vs.filter(function (x) { return /^id([-_]|$)/i.test(x.lang); })[0] || null;
    } catch (e) {}
  }
  if (canSpeak) {
    pickVoice();
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", pickVoice);
    else speechSynthesis.onvoiceschanged = pickVoice;
  }
  function speak(text, charId) {
    if (!state.voice || !canSpeak) return 0;
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "id-ID";
      var v = (CH[charId] && CH[charId].voice) || {};
      u.pitch = v.pitch || 1; u.rate = (v.rate || 1) * AS().voiceRate;
      if (!idVoice) pickVoice();
      if (idVoice) u.voice = idVoice;
      // Chrome can get stuck in a paused state after cancel(); resume first
      if (speechSynthesis.paused) speechSynthesis.resume();
      speechSynthesis.speak(u);
      return text.length * 62 / (u.rate || 1);
    } catch (e) { return 0; }
  }
  function hush() { try { if (canSpeak) speechSynthesis.cancel(); } catch (e) {} }

  /* ---------- scenario count in static copy ---------- */
  document.querySelectorAll(".n-sc").forEach(function (el) { el.textContent = SC.length; });

  /* ---------- title ---------- */
  var best = store("pasti_best");
  if (best) $("best").textContent = "Skor terbaikmu: " + best + " poin";
  var sg = $("sideGuides");
  sg.innerHTML = ["hudiyanto", "farid"].map(function (id) {
    var c = CH[id];
    return '<div class="guide">' + renderAvatar(id, 48) + "<div><strong>" + esc(c.name) + "</strong><span>" + esc(c.role) + "</span></div></div>";
  }).join("");

  var tgS = $("tgSound"), tgV = $("tgVoice");
  tgS.addEventListener("click", function () {
    state.sound = !state.sound;
    tgS.setAttribute("aria-pressed", String(state.sound));
    tgS.textContent = "Nada dering: " + (state.sound ? "nyala" : "mati");
  });
  /* Larger text for older players; shared preference with the landing page */
  var tgT = $("tgText");
  function setBig(on) {
    $("screen").classList.toggle("big", on);
    tgT.setAttribute("aria-pressed", String(on));
    tgT.textContent = "Teks besar: " + (on ? "nyala" : "mati");
    try { localStorage.setItem("pasti_bigtext", on ? "1" : "0"); } catch (e) {}
  }
  try { if (localStorage.getItem("pasti_bigtext") === "1") setBig(true); } catch (e) {}
  tgT.addEventListener("click", function () { setBig(!$("screen").classList.contains("big")); });

  /* Full motion override: only offered when the device asks for reduced motion */
  var tgM = $("tgMotion"), mq = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  function setMotion(on) {
    document.documentElement.classList.toggle("motion-on", on);
    tgM.setAttribute("aria-pressed", String(on));
    tgM.textContent = "Animasi penuh: " + (on ? "nyala" : "mati");
    try { localStorage.setItem("pasti_motion", on ? "1" : "0"); } catch (e) {}
  }
  function syncMotionUI() {
    var reduced = !!(mq && mq.matches);
    tgM.hidden = !reduced; $("motionNote").hidden = !reduced;
  }
  try { if (localStorage.getItem("pasti_motion") === "1") setMotion(true); } catch (e) {}
  syncMotionUI();
  if (mq) { if (mq.addEventListener) mq.addEventListener("change", syncMotionUI); else if (mq.addListener) mq.addListener(syncMotionUI); }
  tgM.addEventListener("click", function () { setMotion(!document.documentElement.classList.contains("motion-on")); });

  /* Mode kelas: projector-friendly, no timer, lettered choices for audience voting */
  var tgK = $("tgKelas");
  state.kelas = false;
  function setKelas(on) {
    state.kelas = on;
    document.body.classList.toggle("kelas", on);
    tgK.setAttribute("aria-pressed", String(on));
    tgK.textContent = "Mode kelas (proyektor): " + (on ? "nyala" : "mati");
    if (on) setBig(true);
  }
  tgK.addEventListener("click", function () { setKelas(!state.kelas); });
  if (new URLSearchParams(location.search).get("mode") === "kelas") setKelas(true);

  /* Caller voice is on by default; a player who turns it off keeps that choice on this device */
  function syncVoice() {
    tgV.setAttribute("aria-pressed", String(state.voice));
    tgV.textContent = "Suara penelepon: " + (state.voice ? "nyala" : "mati");
  }
  if (store("pasti_voice") === "0") state.voice = false;
  if (!canSpeak) { state.voice = false; tgV.disabled = true; tgV.textContent = "Suara tidak didukung browser ini"; }
  else syncVoice();
  tgV.addEventListener("click", function () {
    state.voice = !state.voice;
    store("pasti_voice", state.voice ? "1" : "0");
    syncVoice();
    if (state.voice) speak("Suara penelepon aktif.", "hudiyanto"); else hush();
  });

  function begin(i) {
    state.idx = i;
    if (!state.seenBrief) { show("v-brief"); return; }
    incoming();
  }
  $("btnStart").addEventListener("click", function () { var n = nextUnplayed(-1); begin(n < 0 ? 0 : n); });
  $("btnHub").addEventListener("click", hub);
  /* Anonymous event log (see analytics.js). No-op if the module is missing. */
  function track(type, data) {
    if (!window.PastiAnalytics) return;
    data = data || {}; if (state.kelas) data.kelas = true; if (PACK) data.pack = PACK;
    window.PastiAnalytics.track(type, data);
  }
  var ageSel = $("ageSel");
  function applyAge(fromUser) {
    group = AV ? AV.ageGroup(ageSel.value) : "dewasa";
    var note = AV ? AV.AGE_NOTE[group] : "";
    $("ageNote").textContent = note; $("ageNote").hidden = !note;
    // Seniors get large text once when they pick the age; they can still turn it off
    if (fromUser && AS().bigText) setBig(true);
  }
  if (window.PastiAnalytics) ageSel.value = window.PastiAnalytics.getAge();
  applyAge(false);
  ageSel.addEventListener("change", function () {
    if (window.PastiAnalytics) window.PastiAnalytics.setAge(ageSel.value);
    applyAge(true);
  });

  /* Event mode: a nickname is required before the first call (it is shown on the projector) */
  if (EVENT) {
    $("eventBar").hidden = false;
    $("eventCode").textContent = EVENT;
    $("joinBox").hidden = false;
    $("nameInp").value = store("asg_name") || "";
    $("teamInp").value = store("asg_team") || "";
  }
  $("btnGo").addEventListener("click", function () {
    if (EVENT) {
      var nm = BOARD.cleanText($("nameInp").value, 24);
      if (!nm) { $("nameErr").hidden = false; $("nameInp").focus(); return; }
      $("nameErr").hidden = true;
      store("asg_name", nm); store("asg_team", BOARD.cleanText($("teamInp").value, 32));
    }
    state.seenBrief = true; state.t0 = Date.now(); incoming();
  });
  $("btnHome").addEventListener("click", function () { show("v-title"); });

  /* ---------- hub ---------- */
  function hub() {
    token++; stopRing(); hush(); stopPressure(); clearInterval(clockInt);
    var saved = 0, total = 0, played = 0, lost = 0;
    SC.forEach(function (s, i) { total += s.stake; var r = state.results[i]; if (r) { played++; if (r.win) saved += s.stake; else lost++; } });
    var n = SC.length, stage =
      played === 0 ? "start" : played === n ? "done" : played === n - 1 ? "last" :
      played === 1 ? "first" : played < n / 2 ? "early" : played < n * 0.75 ? "half" : "late";
    var greet = lost > 0 && played < n ? GD.hub.anyLose : GD.hub[stage];
    $("hubGreet").innerHTML = renderAvatar("farid", 44) + "<p><strong>" + esc(CH.farid.name) + "</strong>" + esc(T(greet)) + "</p>";
    $("hubScore").textContent = totalScore() + " poin";
    $("savedTxt").textContent = rp(saved);
    $("savedBar").style.width = (total ? saved / total * 100 : 0) + "%";
    $("savedSub").textContent = played === 0
      ? "Belum ada telepon yang kamu angkat. Pilih satu di bawah."
      : "Dari " + rp(total) + " yang dipertaruhkan di " + SC.length + " telepon. " + played + "/" + SC.length + " sudah diangkat.";
    $("calls").innerHTML = SC.map(function (s, i) {
      var c = CH[s.char], r = state.results[i];
      var st = r ? (r.win ? '<span class="status win">Aman · ' + r.got + "/" + r.shown + "</span>" : '<span class="status lose">Tertipu</span>') : '<span class="status new">Belum</span>';
      return '<li><button class="call-item" type="button" data-i="' + i + '">' + renderAvatar(s.char, 48) +
        '<span><span class="nm">' + esc(c.name) + " · " + esc(s.title) + '</span><span class="md">' + esc(s.modus) + (r ? " · ketuk untuk ulang" : "") + "</span></span>" + st + "</button></li>";
    }).join("");
    $("calls").querySelectorAll(".call-item").forEach(function (b) {
      b.addEventListener("click", function () { begin(parseInt(b.getAttribute("data-i"), 10)); });
    });
    var rep = $("btnReport");
    rep.disabled = played < SC.length;
    rep.textContent = played < SC.length ? "Selesaikan " + (SC.length - played) + " telepon lagi untuk membuka rapor" : "Lihat rapor akhir";
    show("v-hub");
  }
  $("btnReport").addEventListener("click", function () { if (doneCount() === SC.length) finale(); });

  /* ---------- incoming ---------- */
  function renderProgress() {
    $("progress").innerHTML = SC.map(function (_, i) {
      var r = state.results[i];
      return '<i class="' + (i === state.idx ? "now" : r ? (r.win ? "win" : "lose") : "") + '"></i>';
    }).join("");
  }

  function incoming() {
    token++;
    var s = SC[state.idx], c = CH[s.char];
    cur = { i: state.idx, s: s, c: c, flagsGot: [], flagsShown: [], gained: 0, declined: false, gloss: new Set() };
    track("call", { s: s.id });
    renderProgress();
    $("inName").textContent = c.name;
    $("inNum").textContent = c.displayNumber;
    $("inTag").textContent = c.callerTag;
    $("inAv").innerHTML = renderAvatar(s.char, 124);
    $("inCtx").innerHTML = "<b>Telepon " + (state.idx + 1) + " dari " + SC.length + ".</b> " + esc(T(s.context));
    var old = document.querySelector("#v-incoming .toast"); if (old) old.remove();
    show("v-incoming");
    startRing();
  }

  $("btnDecline").addEventListener("click", function () {
    if (cur.declined) return;
    cur.declined = true;
    track("decline", { s: cur.s.id });
    stopRing();
    cur.gained += PTS_DECLINE;
    var t = document.createElement("p");
    t.className = "toast"; t.setAttribute("role", "status");
    t.innerHTML = "<strong>+" + PTS_DECLINE + " poin, refleks bagus.</strong> Di dunia nyata, mengabaikan nomor asing itu aman. Tapi ini latihan: angkat untuk mempelajari skripnya.";
    document.querySelector("#v-incoming .incoming").appendChild(t);
  });
  $("btnAccept").addEventListener("click", function () { stopRing(); startCall(); });

  /* ---------- call ---------- */
  function startCall() {
    var s = cur.s, c = cur.c;
    $("callAv").innerHTML = renderAvatar(s.char, 42);
    $("callName").textContent = c.name + " · " + c.role.replace(/"/g, "");
    $("callRole").textContent = s.modus;
    $("scoreChip").textContent = liveScore();
    $("chat").innerHTML = "";
    $("choices").innerHTML = "";
    cur.hintUsed = false;
    $("helpbar").hidden = true;
    $("hintAv").innerHTML = renderAvatar("hudiyanto", 34);
    $("btnHint").disabled = false;
    $("hintLbl").innerHTML = "Tanya Pak Hudi <small>" + PTS_HINT + " poin, sekali per telepon</small>";
    var sec = 0;
    $("clock").textContent = "00:00";
    clearInterval(clockInt);
    clockInt = setInterval(function () {
      sec++;
      $("clock").textContent = String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
    }, 1000);
    show("v-call");
    playBeat(s.start);
  }

  function scrollChat() { var ch = $("chat"); ch.scrollTop = ch.scrollHeight; }

  function addLine(line) {
    var from = line.from || "caller";
    var m = document.createElement("div");
    m.className = "msg " + from;
    m.innerHTML = '<div class="bubble">' + esc(line.t) +
      '<button class="flagbtn" type="button" aria-label="Tandai kalimat ini sebagai red flag">' + FLAG + "</button></div>" +
      glossHTML(line.t, cur.gloss);
    if (line.flag) cur.flagsShown.push(line);
    m.querySelector(".flagbtn").addEventListener("click", function () { tapFlag(m, line); });
    $("chat").appendChild(m);
    scrollChat();
  }

  function tapFlag(m, line) {
    var btn = m.querySelector(".flagbtn");
    if (btn.disabled) return;
    btn.disabled = true;
    var why = document.createElement("p");
    if (line.flag) {
      m.classList.add("flagged");
      btn.setAttribute("aria-label", "Sudah ditandai sebagai red flag");
      cur.flagsGot.push(line);
      why.className = "why";
      why.innerHTML = "<strong>Tepat, +" + PTS_FLAG + ".</strong> " + esc(T(line.flag)) + glossHTML(line.flag, cur.gloss);
      addScore(PTS_FLAG);
    } else {
      m.classList.add("okline", "shake");
      btn.setAttribute("aria-label", "Bukan red flag");
      why.className = "why neutral";
      why.textContent = group === "remaja" ? "Ini masih wajar, " + PTS_WRONG + ". Cari yang lebih mencurigakan." :
        group === "senior" ? "Kalimat ini masih wajar, " + PTS_WRONG + ". Coba cari kalimat yang meminta data, uang, atau membuat terburu-buru." :
        "Kalimat ini masih wajar, " + PTS_WRONG + ". Cari tanda yang lebih spesifik.";
      addScore(PTS_WRONG);
    }
    m.appendChild(why);
    scrollChat();
  }

  function addMe(text) {
    var m = document.createElement("div");
    m.className = "msg me";
    m.innerHTML = '<div class="bubble">' + esc(text) + "</div>";
    $("chat").appendChild(m); scrollChat();
  }

  function addTip(text) {
    var m = document.createElement("div");
    m.className = "msg tip";
    m.innerHTML = '<div class="bubble">' + renderAvatar("hudiyanto", 34) + "<p><strong>" + esc(CH.hudiyanto.short) + ":</strong> " + esc(T(text)) + "</p>" + (cur ? glossHTML(text, cur.gloss) : "") + "</div>";
    $("chat").appendChild(m); scrollChat();
  }

  function showTyping() {
    var t = document.createElement("div");
    t.className = "typing"; t.setAttribute("aria-label", "Penelepon sedang bicara");
    t.innerHTML = "<i></i><i></i><i></i>";
    $("chat").appendChild(t); scrollChat();
    return t;
  }

  /* "Tanya Pak Hudi": one hint per call, costs points, never names the answer */
  $("btnHint").addEventListener("click", function () {
    if (!cur || cur.hintUsed) return;
    cur.hintUsed = true;
    var h = (GD.hints[cur.s.id] || {})[cur.beat] || GD.hintFallback;
    addTip(h);
    addScore(PTS_HINT);
    track("hint", { s: cur.s.id, beat: cur.beat });
    this.disabled = true;
    $("hintLbl").innerHTML = "Bantuan sudah dipakai <small>Tersedia lagi di telepon berikutnya</small>";
  });

  async function playBeat(id) {
    var t = token;
    var beat = cur.s.beats[id];
    cur.beat = id;
    $("helpbar").hidden = true;
    $("choices").innerHTML = "";
    stopPressure();
    try {
      for (var i = 0; i < beat.lines.length; i++) {
        var line = beat.lines[i];
        var isCaller = (line.from || "caller") === "caller";
        var typing = isCaller ? showTyping() : null;
        await wait(isCaller ? 550 + Math.min(line.t.length * 14, 900) : 450, t);
        if (typing) typing.remove();
        addLine(line);
        var talk = isCaller ? speak(line.t, cur.s.char) : 0;
        await wait(Math.max(700, Math.min(talk, 4500)), t);
      }
      showChoices(beat);
    } catch (e) { /* stale run */ }
  }

  function showChoices(beat) {
    var box = $("choices");
    box.innerHTML = "";
    $("helpbar").hidden = false;
    var timed = beat.timer && !state.kelas;
    var secs = timed ? Math.round(beat.timer * AS().timerScale) : 0;
    var timeLeft = secs;
    if (timed) startPressure(secs, function (left) { timeLeft = left; });
    beat.choices.forEach(function (ch, i) {
      var b = document.createElement("button");
      b.className = "choice"; b.type = "button";
      if (state.kelas) {
        var L = document.createElement("span"); L.className = "letter"; L.textContent = "ABC".charAt(i);
        b.appendChild(L); b.appendChild(document.createTextNode(ch.t));
      } else b.textContent = ch.t;
      b.addEventListener("click", function () { choose(ch, timed ? timeLeft : 0); });
      box.appendChild(b);
    });
    scrollChat();
  }

  function startPressure(total, onTick) {
    var left = total, bar = $("pressureBar");
    $("pressure").hidden = false;
    bar.classList.remove("hot");
    bar.style.transition = "none"; bar.style.width = "100%";
    void bar.offsetWidth;
    bar.style.transition = "";
    var t = token;
    pressureInt = setInterval(function () {
      if (t !== token) return stopPressure();
      left--; onTick(Math.max(left, 0));
      bar.style.width = Math.max(0, left / total * 100) + "%";
      if (left <= total * 0.35) bar.classList.add("hot");
      if (left <= 0) {
        stopPressure();
        addLine({ t: "Halo?! Halo?! Cepat dong, waktunya hampir habis!" });
        speak("Halo?! Cepat dong!", cur.s.char);
      }
    }, 1000);
  }
  function stopPressure() { clearInterval(pressureInt); pressureInt = null; $("pressure").hidden = true; }

  async function choose(ch, timeLeft) {
    token++;
    var t = token;
    hush(); stopPressure();
    $("choices").innerHTML = "";
    $("helpbar").hidden = true;
    addMe(ch.t);
    if (ch.next === "WIN" && timeLeft > 0) addScore(timeLeft);
    try {
      if (ch.note) { await wait(500, t); addTip(ch.note); await wait(1800, t); }
      if (ch.next === "WIN" || ch.next === "LOSE") { await wait(700, t); endCall(ch.next === "WIN"); }
      else { await wait(400, t); playBeat(ch.next); }
    } catch (e) { /* stale run */ }
  }

  function endCall(win) {
    clearInterval(clockInt);
    if (win) addScore(PTS_WIN);
    var ov = document.createElement("div");
    ov.className = "ended";
    ov.innerHTML = "<p>" + (win ? T("Telepon kamu tutup") : "Transfer berhasil") + "<span>" + (win ? "Penipu kehilangan kendali." : T("Uangmu sudah berpindah tangan.")) + "</span></p>";
    $("v-call").appendChild(ov);
    var t = token;
    setTimeout(function () {
      if (t !== token) return;
      ov.remove();
      if (win) result(true); else reportGame(function () { result(false); });
    }, 1400);
  }

  /* ---------- Simulasi Lapor (Pak Farid): order the emergency steps before golden time runs out ---------- */
  var repInt = null;
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  function reportGame(onDone) {
    var R = GD.report, total = 12, left = total, next = 0, over = false;
    var opts = shuffle(
      R.steps.map(function (s, i) { return { t: s.t, msg: s.ok, step: i }; })
        .concat(R.traps.map(function (s) { return { t: s.t, msg: s.no, trap: true }; }))
    );
    $("repAv").innerHTML = renderAvatar("farid", 60);
    var say = $("repSay");
    say.className = "rep-say"; say.textContent = T(R.intro);
    $("repSlots").innerHTML = R.steps.map(function (_, i) { return '<li class="slot">Langkah ' + (i + 1) + "</li>"; }).join("");
    $("repAsk").hidden = false;
    $("repEnd").innerHTML = "";
    var box = $("repOpts");
    box.innerHTML = "";

    function clock() {
      $("repClock").textContent = Math.max(left, 0) + " jam";
      $("repBar").style.width = Math.max(0, left / total * 100) + "%";
      document.querySelector(".golden").classList.toggle("hot", left <= 3);
    }
    function speakFarid(text, cls) { say.className = "rep-say " + (cls || ""); say.textContent = T(text); }
    function finish(ok) {
      if (over) return;
      over = true;
      clearInterval(repInt);
      box.innerHTML = "";
      $("repAsk").hidden = true;
      var used = total - Math.max(left, 0);
      var bonus = ok ? Math.max(left, 0) * 2 : 0;
      cur.gained += bonus;
      cur.report = { ok: ok, used: used, bonus: bonus };
      track("report", { s: cur.s.id, ok: ok, used: used });
      speakFarid(ok ? R.done.replace("{jam}", used < 1 ? "kurang dari 1" : String(used)) : R.timeout, ok ? "good" : "bad");
      $("repEnd").innerHTML = '<p class="rep-score">' + (ok ? "+" + bonus + " poin bonus lapor cepat" : "Tidak ada bonus kali ini") + "</p>" +
        '<button class="btn btn-red" id="btnRepDone" type="button">' + esc(R.doneButton) + "</button>";
      $("btnRepDone").addEventListener("click", onDone);
      $("btnRepDone").focus();
    }

    opts.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "rep-opt"; b.textContent = o.t;
      b.addEventListener("click", function () {
        if (over) return;
        if (o.trap) {
          left -= 3; b.disabled = true; speakFarid(o.msg, "bad");
        } else if (o.step === next) {
          var slot = $("repSlots").children[next];
          slot.textContent = (next + 1) + ". " + o.t; slot.classList.add("filled");
          b.remove(); next++;
          var first = box.querySelector("button:not(:disabled)"); if (first) first.focus();
          speakFarid(o.msg, "good");
          if (next === R.steps.length) { clock(); finish(true); return; }
        } else {
          left -= 2; speakFarid(R.wrongOrder, "bad");
          b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong");
        }
        clock();
        if (left <= 0) finish(false);
      });
      box.appendChild(b);
    });

    clock();
    show("v-report");
    clearInterval(repInt);
    // The clock keeps moving: 1 "jam" every 2.5 s, so hesitation costs time like in real life.
    repInt = setInterval(function () { left--; clock(); if (left <= 0) finish(false); }, AS().reportTick);
  }

  /* ---------- result ---------- */
  function result(win) {
    var s = cur.s;
    track("outcome", {
      s: s.id, win: win, got: cur.flagsGot.length, shown: cur.flagsShown.length, hint: !!cur.hintUsed,
      missed: cur.flagsShown.filter(function (l) { return cur.flagsGot.indexOf(l) < 0; }).map(function (l) { return l.t.slice(0, 90); })
    });
    state.results[cur.i] = {
      win: win, got: cur.flagsGot.length, shown: cur.flagsShown.length,
      gained: cur.gained, max: cur.flagsShown.length * PTS_FLAG + PTS_WIN
    };
    var bestNow = totalScore();
    if (bestNow > parseInt(store("pasti_best") || "0", 10)) store("pasti_best", String(bestNow));

    var flags = cur.flagsShown.map(function (l) {
      var got = cur.flagsGot.indexOf(l) > -1;
      return '<li class="' + (got ? "got" : "miss") + '"><span class="s" aria-label="' + (got ? "Ditemukan" : "Terlewat") + '">' + (got ? "✓" : "✕") + "</span><span><q>" + esc(l.t) + "</q>" + esc(T(l.flag)) + "</span></li>";
    }).join("");
    var nxt = nextUnplayed(cur.i);
    var lessons = AV ? AV.lessonsFor(s, group) : s.lesson;
    var you = group === "senior" ? "Bapak/Ibu" : "Kamu";
    var terms = AV ? AV.glossFor([s.win, s.lose].concat(lessons, cur.flagsShown.map(function (l) { return l.flag + " " + l.t; })).join(" "), group, null) : [];
    $("resultBody").innerHTML =
      '<div class="verdict ' + (win ? "win" : "lose") + '">' +
        '<h2 id="rTitle">' + you + (win ? " aman" : " tertipu") + "</h2>" +
        '<div class="money">' + (win ? rp(s.stake) + T(" tetap di rekeningmu") : "−" + rp(s.stake)) + "</div>" +
        "<p>" + esc(T(win ? s.win : s.lose)) + "</p>" +
      "</div>" +
      '<div class="blk"><h3>Red flag: ' + cur.flagsGot.length + " dari " + cur.flagsShown.length + T(" kamu temukan") + "</h3>" +
        '<ul class="flaglist">' + (flags || "<li><span></span><span>Tidak ada red flag yang muncul di jalur ini.</span></li>") + "</ul></div>" +
      '<div class="blk mentor">' +
        '<div class="mentor-head">' + renderAvatar("farid", 46) + "<div><strong>" + esc(CH.farid.name) + "</strong><span>" + esc(CH.farid.role) + "</span></div></div>" +
        (cur.report ? '<p class="mentor-say">Simulasi lapor: ' + (cur.report.ok ? "selesai dalam " + (cur.report.used < 1 ? "kurang dari 1" : cur.report.used) + " jam (+" + cur.report.bonus + " poin)." : "golden time habis.") + "</p>" : "") +
        '<p class="mentor-say">' + esc(T(win ? (group === "remaja" ? "Mantap! Ingat lagi kenapa langkahmu tepat:" : "Bagus. Ingat lagi kenapa langkahmu tepat:") : (group === "remaja" ? "Santai, ini latihan. Lain kali coba ini:" : "Tidak apa-apa, ini latihan. Lain kali lakukan ini:"))) + "</p>" +
        '<ol class="lesson">' + lessons.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>" +
        (terms.length ? '<details class="kamus"><summary>Kamus istilah (' + terms.length + ")</summary><dl>" + terms.map(function (g) { return "<dt>" + esc(g.term) + "</dt><dd>" + esc(g.def) + "</dd>"; }).join("") + "</dl></details>" : "") +
        // Hidden while the Satgas PASTI landing page (which holds the support services) is hidden.
        // To restore: set SHOW_SERVICES_LINK = true below.
        (win || !SHOW_SERVICES_LINK ? "" : '<p class="mentor-svc">' + esc(GD.services.text) + ' <a href="/anti-scam-generation/layanan/">' + esc(GD.services.link) + "</a></p>") +
        "</div>" +
      '<div class="result-actions">' +
        (nxt >= 0
          ? '<button class="btn btn-red" id="btnNext" type="button">Angkat telepon berikutnya</button>'
          : '<button class="btn btn-red" id="btnFinal" type="button">Lihat rapor akhir</button>') +
        '<button class="btn" id="btnToHub" type="button">Riwayat panggilan</button>' +
      "</div>";
    $("resultBody").scrollTop = 0;
    show("v-result");
    if (nxt >= 0) $("btnNext").addEventListener("click", function () { state.idx = nxt; incoming(); });
    else $("btnFinal").addEventListener("click", finale);
    $("btnToHub").addEventListener("click", hub);
    cur = null;
  }

  /* ---------- final ---------- */
  function rankFor(pct) {
    if (pct >= 90) return { r: "Agen PASTI", d: "Refleksmu tajam. Sekarang ajak orang tua dan teman-temanmu berlatih." };
    if (pct >= 70) return { r: "Penjaga Keluarga", d: "Kamu jarang terkecoh. Asah lagi kepekaan pada red flag yang halus." };
    if (pct >= 40) return { r: "Warga Waspada", d: "Beberapa taktik masih berhasil menekanmu. Ulangi supaya refleksnya melekat." };
    return { r: "Calon Korban", d: "Tidak apa-apa, justru ini gunanya latihan. Ulangi dan perhatikan pola tekanannya." };
  }

  /* Send one finished run to the event leaderboard and show the player's place */
  function submitBoard(r) {
    var box = $("boardRes"), url = "/ranking/?event=" + encodeURIComponent(EVENT);
    BOARD.submit({
      event: EVENT, name: store("asg_name"), team: store("asg_team"),
      score: r.score, pct: r.pct, wins: r.wins, total: SC.length,
      ms: state.t0 ? Date.now() - state.t0 : 0, pack: PACK
    }).then(function (res) {
      box.innerHTML = "<b>Peringkat #" + res.rank + "</b> dari " + res.of + " peserta di acara " + esc(EVENT) + ". Lihat layar proyektor." +
        (BOARD.online ? "" : '<small>Mode lokal: skor hanya tersimpan di perangkat ini.</small>') +
        ' <a href="' + url + '">Buka papan ranking</a>';
      track("board_submit", { ok: true });
    }).catch(function (e) {
      var why = e && e.message && !/^HTTP|fetch|network/i.test(e.message) ? esc(e.message) + " " : "Periksa koneksi internet, lalu ";
      box.innerHTML = "Skor gagal terkirim. " + why + "<button class=\"link-btn\" id=\"boardRetry\" type=\"button\">kirim ulang</button>.";
      $("boardRetry").addEventListener("click", function () { box.textContent = "Mengirim ulang…"; submitBoard(r); });
      track("board_submit", { ok: false });
    });
  }

  function finale() {
    token++;
    var keys = Object.keys(state.results);
    var max = keys.reduce(function (a, k) { return a + state.results[k].max; }, 0);
    var score = totalScore();
    var pct = Math.max(0, Math.min(100, Math.round(score / max * 100)));
    var rk = rankFor(pct);
    track("final", { score: score, pct: pct });
    var saved = 0, total = 0, wins = 0;
    SC.forEach(function (s, i) { total += s.stake; if (state.results[i] && state.results[i].win) { saved += s.stake; wins++; } });

    $("finalBody").innerHTML =
      '<div class="duo">' + renderAvatar("hudiyanto", 78) + renderAvatar("farid", 78) + "</div>" +
      '<h2 id="fTitle">' + rk.r + "</h2>" +
      '<p class="rank-d">' + rk.d + "</p>" +
      '<p class="score">' + score + " <small>poin · " + pct + "%</small></p>" +
      '<p class="savings"><b>' + rp(saved) + "</b>terselamatkan dari " + rp(total) + ". Lolos " + wins + " dari " + SC.length + " telepon.</p>" +
      '<ul class="recap">' + SC.map(function (s, i) {
        var r = state.results[i];
        return "<li><span>" + esc(s.title) + '</span><span class="' + (r.win ? "w" : "l") + '">' + (r.win ? "Aman" : "Tertipu") + " · " + r.got + "/" + r.shown + "</span></li>";
      }).join("") + "</ul>" +
      '<button class="btn btn-red" id="btnShare" type="button">Tantang keluarga dan teman</button>' +
      '<button class="btn" id="btnCard" type="button">Unduh kartu hasil (gambar)</button>' +
      '<p class="share-msg" id="shareMsg" role="status"></p>' +
      (EVENT ? '<div class="board-res" id="boardRes" role="status">Mengirim skor ke papan ranking…</div>' : "") +
      '<div class="row"><button class="btn" id="btnAgain" type="button">Main lagi</button><a class="btn" href="/#lapor">Cara lapor</a></div>' +
      '<p class="lapor">Pernah mengalami ini sungguhan? Hubungi bankmu, lalu lapor ke IASC lewat iasc.ojk.go.id atau Kontak OJK 157, idealnya dalam 12 jam.</p>';
    show("v-final");

    $("btnAgain").addEventListener("click", function () { state.results = {}; state.idx = 0; state.t0 = Date.now(); hub(); });
    if (EVENT) submitBoard({ score: score, pct: pct, wins: wins });
    $("btnShare").addEventListener("click", function () {
      var text = "Aku dapat " + score + " poin (" + rk.r + ") di Scam Call Simulator dan lolos " + wins + "/" + SC.length + " telepon penipu. Coba kamu:";
      var url = location.origin + location.pathname + (PACK ? "?pack=" + encodeURIComponent(PACK) : "");
      if (navigator.share) {
        navigator.share({ title: "Scam Call Simulator", text: text, url: url }).catch(function () {});
      } else if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text + " " + url).then(
          function () { $("shareMsg").textContent = "Tautan tantangan tersalin. Tempel di chat keluarga."; },
          function () { $("shareMsg").textContent = "Gagal menyalin. Bagikan alamat halaman ini secara manual."; });
      } else { $("shareMsg").textContent = "Bagikan alamat halaman ini: " + url; }
    });
    $("btnCard").addEventListener("click", function () {
      var btn = this;
      btn.disabled = true; btn.textContent = "Menyiapkan gambar…";
      makeCard({ score: score, pct: pct, rank: rk.r, wins: wins, total: SC.length, saved: saved }, function (blob) {
        btn.disabled = false; btn.textContent = "Unduh kartu hasil (gambar)";
        if (!blob) { $("shareMsg").textContent = "Gambar gagal dibuat. Coba lagi, atau bagikan tautan."; return; }
        var file = new File([blob], "hasil-scam-call-simulator.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: "Hasil Scam Call Simulator" }).catch(function () {});
        } else {
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob); a.download = file.name;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
          $("shareMsg").textContent = "Kartu hasil terunduh. Kirim ke grup keluarga.";
        }
        track("share_card", { score: score });
      });
    });
  }

  /* ---------- shareable result card (1080x1350 PNG, drawn on canvas) ---------- */
  function loadImg(src) {
    return new Promise(function (res) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src; });
  }
  function wrapText(ctx, text, x, y, maxW, lh) {
    var words = text.split(" "), line = "";
    words.forEach(function (w) {
      var t = line ? line + " " + w : w;
      if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, y); y += lh; line = w; } else line = t;
    });
    ctx.fillText(line, x, y); return y;
  }
  function makeCard(d, done) {
    var W = 1080, H = 1350, cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    var ctx = cv.getContext("2d");
    var base = window.ASSET_BASE || "";
    Promise.all([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      loadImg(base + CH.hudiyanto.image), loadImg(base + CH.farid.image)
    ]).then(function (r) {
      var navy = "#14213D", yellow = "#FFC93C", red = "#D62839", cream = "#FFF6E9", green = "#1F7A5C";
      ctx.fillStyle = yellow; ctx.fillRect(0, 0, W, H);
      // card
      ctx.fillStyle = navy; roundRect(ctx, 80, 90, W - 160, H - 180, 48); ctx.fill();
      ctx.fillStyle = cream; roundRect(ctx, 70, 80, W - 160, H - 180, 48); ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = navy; ctx.stroke();
      ctx.fillStyle = navy; ctx.textAlign = "center";
      ctx.font = "800 46px 'Bricolage Grotesque', sans-serif";
      ctx.fillText("SCAM CALL SIMULATOR", W / 2, 190);
      // avatars
      [r[1], r[2]].forEach(function (img, i) {
        var cx = W / 2 - 70 + i * 140, cy = 330, rad = 90;
        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.closePath();
        ctx.fillStyle = "#FFE7A3"; ctx.fill(); ctx.clip();
        if (img) ctx.drawImage(img, cx - rad, cy - rad, rad * 2, rad * 2);
        ctx.restore();
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.lineWidth = 8; ctx.strokeStyle = navy; ctx.stroke();
      });
      ctx.fillStyle = navy;
      ctx.font = "800 64px 'Bricolage Grotesque', sans-serif";
      ctx.fillText(d.rank, W / 2, 520);
      ctx.font = "800 190px 'Bricolage Grotesque', sans-serif";
      ctx.fillText(String(d.score), W / 2, 720);
      ctx.font = "700 38px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("poin · " + d.pct + "%", W / 2, 780);
      // lolos pill
      ctx.fillStyle = green; roundRect(ctx, 190, 840, W - 380, 100, 24); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.font = "800 44px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("Lolos " + d.wins + " dari " + d.total + " telepon penipu", W / 2, 906);
      ctx.fillStyle = navy; ctx.font = "600 36px 'Plus Jakarta Sans', sans-serif";
      wrapText(ctx, "Saldo terselamatkan " + rp(d.saved) + ". Kamu bisa lebih baik? Coba simulatornya dan kenali red flag penipu.", W / 2, 1010, W - 300, 50);
      ctx.fillStyle = red; ctx.font = "800 34px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("Tertipu sungguhan? Lapor di iasc.ojk.go.id · 157", W / 2, 1180);
      cv.toBlob(function (b) { done(b); }, "image/png");
    }).catch(function () { done(null); });
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  /* ---------- deep link from landing: game/?s=<id> ---------- */
  var q = new URLSearchParams(location.search).get("s");
  if (q) {
    var di = SC.findIndex(function (s) { return s.id === q; });
    if (di > -1) begin(di);
  }
})();
