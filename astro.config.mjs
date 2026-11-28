// @ts-check
import { defineConfig } from "astro/config";

// Static site: `npm run build` outputs plain HTML/CSS/JS to dist/, ready for any host.
// If the site is served from a sub-folder (e.g. https://domain.id/pasti/), set `base: "/pasti"`.
export default defineConfig({
  // Production domain (Vercel). Used for canonical links. Vercel > Settings > Domains serves
  // www as the main address and redirects hipmikotamalang.com to it, so canonical uses www.
  // (Redirects between www and the bare domain are managed ONLY in Vercel Domains; adding one in
  // vercel.json as well caused an endless redirect loop that blocked all CSS/JS/images.)
  site: "https://www.hipmikotamalang.com",
  output: "static",
  // Also expose NEXT_PUBLIC_* (set by Vercel's Supabase integration) to browser code.
  // Only public values use these prefixes; server secrets such as SUPABASE_SERVICE_ROLE_KEY do not.
  vite: { envPrefix: ["PUBLIC_", "NEXT_PUBLIC_"] },
  trailingSlash: "ignore",
  build: { format: "directory" },
  // The HIPMI page moved to the home page; keep old shared links working.
  // The Anti-Scam Generation page moved from /satgas-pasti/ (some browsers cached an old
  // permanent redirect from that address to "/", so links use the new address only).
  redirects: { "/hipmi-malang": "/", "/satgas-pasti": "/anti-scam-generation/" }
});
