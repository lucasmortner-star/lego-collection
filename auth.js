// Signing in to the LEGO collection site with the family accounts (Supabase project "Ortner House",
// the same accounts as assist.ortner-family.com). The session lives in a cookie shared by every
// *.ortner-family.com site, so one sign-in covers them all. Who may open this site is the
// site_access table, checked by can_open('lego').
//
// These files sit outside the gate (netlify/edge-functions/gate.ts) so the sign-in page can load.
import { CONFIG } from "./supabase-config.js";
import { sharedStorage } from "./shared-session.js";

export const SITE = "lego";

function loadClientScript() {
  if (window.supabase) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "/vendor/supabase.js";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Couldn't load the sign-in code."));
    document.head.append(s);
  });
}

let client;
export async function getClient() {
  if (client) return client;
  await loadClientScript();
  client = window.supabase.createClient(CONFIG.url, CONFIG.key, {
    auth: { persistSession: true, autoRefreshToken: true, storage: sharedStorage },
  });
  return client;
}

// Where to come back to after signing in: only a path on this site.
export function safeNext(raw) {
  return typeof raw === "string" && raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";
}
export const signInUrl = (why) =>
  `/signin/?next=${encodeURIComponent(location.pathname + location.search + location.hash)}${why ? `&why=${why}` : ""}`;

// "ok", "signed-out" or "not-allowed". Offline (or Supabase unreachable) counts as ok:
// the app opens from what's saved on the device.
export async function checkAccess() {
  const sb = await getClient();
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return { state: "signed-out" };
  const { data, error } = await sb.rpc("can_open", { p_site: SITE });
  if (error) return { state: "ok", session, unchecked: true };
  return { state: data ? "ok" : "not-allowed", session };
}

export async function myProfile() {
  const sb = await getClient();
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return null;
  const { data } = await sb.from("profiles").select("name, role, active").eq("id", session.user.id).maybeSingle();
  return data ? { ...data, email: session.user.email, id: session.user.id } : null;
}

// The family's sites, all signed in to with the same account. "open: true" means every active
// member may open it (the tracker); the rest need a site_access row. Add new subdomains here.
export const FAMILY_SITES = [
  { site: "assist", name: "Ortner House", note: "Daily duties, meals, shopping, house and cars", url: "https://assist.ortner-family.com/", open: true },
  { site: "prepare", name: "Family Preparedness", note: "Food, water, energy and the plan", url: "https://prepare.ortner-family.com/" },
  { site: "lego", name: "LEGO Collection", note: "Sets, minifigs, builds and possible buys", url: "https://lego.ortner-family.com/" },
];

// The family sites this person may open.
export async function mySites() {
  const sb = await getClient();
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return [];
  const { data } = await sb.from("site_access").select("site").eq("user_id", session.user.id);
  const granted = new Set((data || []).map((r) => r.site));
  return FAMILY_SITES.filter((s) => s.open || granted.has(s.site)).map((s) => s.site);
}

export async function signOut() {
  const sb = await getClient();
  await sb.auth.signOut({ scope: "local" });
}
