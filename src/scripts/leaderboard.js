/*
 * PAPAN RANKING ACARA: Anti-Scam Generation
 * ------------------------------------------------------------
 * Skor peserta dikelompokkan per "kode acara" (mis. HIPMI-RAKER).
 *
 * ONLINE (untuk acara sungguhan): isi dua variabel di file .env lalu build ulang
 *   PUBLIC_ASG_SUPABASE_URL=https://xxxx.supabase.co
 *   PUBLIC_ASG_SUPABASE_KEY=<anon / publishable key>
 * dan jalankan supabase/leaderboard.sql sekali di SQL Editor Supabase.
 * Di Vercel: isi dua variabel yang sama di Project Settings > Environment Variables,
 * lalu Redeploy (nilainya ditanam saat build). Cek koneksi: npm run db:check
 * Skor dari HP semua peserta lalu tampil live di /ranking/ (proyektor).
 *
 * LOKAL (tanpa .env): skor hanya tersimpan di perangkat ini. Cukup untuk uji coba,
 * atau kalau semua peserta bergiliran main di satu laptop.
 *
 * Data yang disimpan: nama panggilan, tim/instansi (opsional), skor, jumlah telepon
 * lolos, lama bermain, dan ID acak perangkat (supaya satu orang tampil sekali).
 */
/* Our own variable names first; otherwise the names that the Supabase integration in the
   Vercel Marketplace creates automatically (only public anon/publishable values, never secrets). */
const ENV = import.meta.env;
const URL_ = (ENV.PUBLIC_ASG_SUPABASE_URL || ENV.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const KEY = ENV.PUBLIC_ASG_SUPABASE_KEY || ENV.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || ENV.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const ONLINE = !!(URL_ && KEY);
const TABLE = "asg_scores";
const LOCAL = "asg_board_";

function cleanEvent(v) {
  return String(v || "").trim().toUpperCase().replace(/\s+/g, "-").replace(/[^A-Z0-9-]/g, "").replace(/-+/g, "-").slice(0, 24);
}
function cleanText(v, max) {
  return String(v || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
}
function pid() {
  try {
    let p = localStorage.getItem("asg_pid");
    if (!p) { p = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); localStorage.setItem("asg_pid", p); }
    return p;
  } catch (e) { return "anon" + Math.random().toString(36).slice(2, 10); }
}
function readLocal(ev) {
  try { return JSON.parse(localStorage.getItem(LOCAL + ev) || "[]"); } catch (e) { return []; }
}
function writeLocal(ev, list) {
  try { localStorage.setItem(LOCAL + ev, JSON.stringify(list.slice(-500))); } catch (e) { /* storage blocked */ }
}
/* Legacy anon keys are JWTs ("eyJ…") and also go in Authorization; the newer
   publishable keys ("sb_publishable_…") must only be sent as `apikey`. */
function headers(extra) {
  const h = { apikey: KEY, "Content-Type": "application/json" };
  if (KEY.startsWith("eyJ")) h.Authorization = "Bearer " + KEY;
  return Object.assign(h, extra || {});
}
/* Higher score wins; on a tie the faster run wins; then the earlier finisher. */
function order(a, b) { return b.score - a.score || a.ms - b.ms || String(a.created_at).localeCompare(String(b.created_at)); }
/* One row per device: keep each player's best run. */
function bestPerPlayer(rows) {
  const best = new Map();
  rows.forEach((r) => { const k = r.pid || r.id; const b = best.get(k); if (!b || order(r, b) < 0) best.set(k, r); });
  return [...best.values()].sort(order);
}

async function all(event) {
  const ev = cleanEvent(event);
  if (!ev) return [];
  if (!ONLINE) return readLocal(ev);
  const q = `${URL_}/rest/v1/${TABLE}?select=id,created_at,pid,name,team,score,pct,wins,total,ms&event=eq.${encodeURIComponent(ev)}&order=score.desc,ms.asc&limit=1000`;
  const res = await fetch(q, { headers: headers(), cache: "no-store" });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

const Board = {
  online: ONLINE,
  cleanEvent,
  cleanText,
  pid,
  /** Ranked list, best run per player. */
  async ranking(event) { return bestPerPlayer(await all(event)); },
  /** Saves one finished run. Resolves to { rank, of } for this player. */
  async submit(run) {
    const ev = cleanEvent(run.event);
    const row = {
      event: ev, pid: pid(),
      name: cleanText(run.name, 24) || "Peserta",
      team: cleanText(run.team, 32) || null,
      score: Math.round(run.score), pct: Math.round(run.pct),
      wins: run.wins, total: run.total, ms: Math.max(0, Math.round(run.ms)),
      pack: run.pack || null
    };
    if (ONLINE) {
      const res = await fetch(`${URL_}/rest/v1/${TABLE}`, { method: "POST", headers: headers({ Prefer: "return=minimal" }), body: JSON.stringify(row) });
      if (!res.ok) {
        let msg = "HTTP " + res.status;
        try { const j = await res.json(); if (j && j.code === "P0001" && j.message) msg = j.message; } catch (e) {}
        throw new Error(msg);
      }
    } else {
      const list = readLocal(ev);
      list.push(Object.assign({ id: Date.now() + "-" + Math.random().toString(36).slice(2, 6), created_at: new Date().toISOString() }, row));
      writeLocal(ev, list);
    }
    const ranked = await this.ranking(ev);
    const i = ranked.findIndex((r) => r.pid === row.pid);
    return { rank: i + 1, of: ranked.length };
  },
  /** Local mode only: wipe this event's scores on this device. */
  clearLocal(event) { try { localStorage.removeItem(LOCAL + cleanEvent(event)); } catch (e) {} }
};

window.PastiBoard = Board;
export default Board;
