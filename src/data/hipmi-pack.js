// The "usaha" scenario pack shown on the HIPMI pages (navbar dropdown + Anti-Scam Usaha page).
import { SCENARIOS } from "./scenarios.js";

export const PACK = "usaha";
const NEW_IDS = ["supplier", "po-palsu", "modal-kilat"];
export const pack = SCENARIOS.filter((s) => (s.packs || []).includes(PACK))
  .sort((a, b) => Number(NEW_IDS.includes(b.id)) - Number(NEW_IDS.includes(a.id)));
const rp = (n) => "Rp" + n.toLocaleString("id-ID");
export const rows = pack.map((s) => ({
  id: s.id,
  title: s.title.replace(/"/g, ""),
  modus: s.modus,
  stake: rp(s.stake),
  isNew: NEW_IDS.includes(s.id)
}));
export const total = rp(pack.reduce((a, s) => a + s.stake, 0));
