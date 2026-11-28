// Cek koneksi papan ranking ke Supabase: npm run db:check
// Membaca PUBLIC_ASG_SUPABASE_URL / _KEY dari environment atau file .env.
import { readFileSync } from "node:fs";

const env = { ...process.env };
for (const f of [".env", ".env.local"]) try {
  for (const line of readFileSync(f, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !env[m[1]]) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch {}

const url = (env.PUBLIC_ASG_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const key = env.PUBLIC_ASG_SUPABASE_KEY || env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
if (url) console.log("Memakai " + (env.PUBLIC_ASG_SUPABASE_URL ? "PUBLIC_ASG_SUPABASE_*" : "NEXT_PUBLIC_SUPABASE_* (integrasi Vercel)") + " → " + url);
if (!url || !key) {
  console.log("✗ PUBLIC_ASG_SUPABASE_URL / PUBLIC_ASG_SUPABASE_KEY belum diisi (.env). Situs akan jalan dalam mode lokal.");
  process.exit(1);
}
if (/service_role|sb_secret_/.test(key) || (key.startsWith("eyJ") && JSON.parse(Buffer.from(key.split(".")[1], "base64url")).role === "service_role")) {
  console.log("✗ Ini kunci RAHASIA (service_role/secret). Jangan dipakai di situs; pakai anon/publishable key.");
  process.exit(1);
}
const h = { apikey: key, "Content-Type": "application/json" };
if (key.startsWith("eyJ")) h.Authorization = "Bearer " + key;

const read = await fetch(`${url}/rest/v1/asg_scores?select=id&limit=1`, { headers: h });
if (!read.ok) {
  const t = await read.text();
  console.log(`✗ Baca gagal (HTTP ${read.status}). ${/does not exist|PGRST205|42P01/.test(t) ? "Tabel belum ada: jalankan supabase/leaderboard.sql di SQL Editor." : t}`);
  process.exit(1);
}
console.log("✓ Terhubung, tabel asg_scores bisa dibaca.");

const row = { event: "CEK-KONEKSI", pid: "cek" + Date.now().toString(36), name: "Cek", score: 0, pct: 0, wins: 0, total: 1, ms: 0 };
const ins = await fetch(`${url}/rest/v1/asg_scores`, { method: "POST", headers: { ...h, Prefer: "return=minimal" }, body: JSON.stringify(row) });
console.log(ins.ok ? "✓ Tulis skor berhasil (baris uji di acara CEK-KONEKSI)." : `✗ Tulis gagal (HTTP ${ins.status}): ${await ins.text()}`);

const del = await fetch(`${url}/rest/v1/asg_scores?event=eq.CEK-KONEKSI`, { method: "DELETE", headers: { ...h, Prefer: "return=representation" } });
// Safe when the database refuses (permission denied) or deletes nothing.
const gone = del.ok ? await del.json() : (del.status === 401 || del.status === 403 ? [] : null);
console.log(Array.isArray(gone) && gone.length === 0 ? "✓ Pengunjung tidak bisa menghapus skor (aman)." : "✗ Pengunjung BISA menghapus skor. Jalankan ulang supabase/leaderboard.sql.");
console.log("\nHapus baris uji di SQL Editor: delete from public.asg_scores where event = 'CEK-KONEKSI';");
process.exit(ins.ok ? 0 : 1);
