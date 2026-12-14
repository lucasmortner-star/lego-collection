// Server-side check of the family sign-in, used by the gate (edge function) and /api/pantry.
// Web APIs only, so it runs in both Deno (edge) and Node (functions).
//
// The session is the Supabase one that public/shared-session.js keeps in cookies
// "sb-<project>-auth-token.0", ".1", … (base64url JSON) for all of .ortner-family.com.
// Its access token is a JWT signed with the project's ES256 key, checked against the
// project's public keys. Whether the person may open this site is asked of the database
// (can_open('lego')), so switching someone off takes effect at once.

export const SUPABASE_URL = "https://ebxfioykzwnhqpbmfzst.supabase.co";
// The publishable key is public by design: the database's security rules decide access.
export const SUPABASE_KEY = "sb_publishable_9_h06lZM4pRTpxkbG9_JsA_ZmfQ24nK";
const COOKIE = "sb-ebxfioykzwnhqpbmfzst-auth-token";
const SITE = "lego";

const b64urlBytes = (s: string) => {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};
const b64urlText = (s: string) => new TextDecoder().decode(b64urlBytes(s));

function cookies(req: Request) {
  const out: Record<string, string> = {};
  for (const part of (req.headers.get("cookie") || "").split(/;\s*/)) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i)] = part.slice(i + 1);
  }
  return out;
}

// The access token: from "Authorization: Bearer …" if sent, else from the shared cookie.
export function accessToken(req: Request): string | null {
  const auth = req.headers.get("authorization") || "";
  if (auth.startsWith("Bearer ")) return auth.slice(7);
  const all = cookies(req);
  let joined = "";
  for (let i = 0; i < 6 && all[`${COOKIE}.${i}`]; i++) joined += all[`${COOKIE}.${i}`];
  if (!joined) return null;
  try {
    const session = JSON.parse(b64urlText(joined));
    return typeof session?.access_token === "string" ? session.access_token : null;
  } catch {
    return null;
  }
}

// ---------- signature ----------
type Jwk = JsonWebKey & { kid?: string };
let keys: { at: number; byKid: Map<string, CryptoKey> } | null = null;
async function publicKeys() {
  if (keys && Date.now() - keys.at < 10 * 60 * 1000) return keys.byKid;
  const res = await fetch(`${SUPABASE_URL}/auth/v1/.well-known/jwks.json`);
  if (!res.ok) throw new Error(`jwks ${res.status}`);
  const { keys: list } = (await res.json()) as { keys: Jwk[] };
  const byKid = new Map<string, CryptoKey>();
  for (const k of list) {
    if (k.kty !== "EC" || k.crv !== "P-256") continue;
    const { kid, key_ops, ...jwk } = k as any;
    byKid.set(kid, await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]));
  }
  keys = { at: Date.now(), byKid };
  return byKid;
}

export type Claims = { sub: string; email?: string; exp: number; role?: string };

// The token's claims if it is genuine, unexpired and for a signed-in person; otherwise null.
export async function verify(token: string | null): Promise<Claims | null> {
  if (!token) return null;
  const [h, p, s] = token.split(".");
  if (!h || !p || !s) return null;
  let header: any, claims: any;
  try { header = JSON.parse(b64urlText(h)); claims = JSON.parse(b64urlText(p)); } catch { return null; }
  if (header.alg !== "ES256") return null;
  let key = (await publicKeys()).get(header.kid);
  if (!key) { keys = null; key = (await publicKeys()).get(header.kid); } // keys rotated
  if (!key) return null;
  const ok = await crypto.subtle.verify(
    { name: "ECDSA", hash: "SHA-256" }, key, b64urlBytes(s), new TextEncoder().encode(`${h}.${p}`),
  );
  if (!ok) return null;
  if (typeof claims.exp !== "number" || claims.exp * 1000 < Date.now()) return null;
  if (claims.iss !== `${SUPABASE_URL}/auth/v1` || claims.role !== "authenticated" || !claims.sub) return null;
  return claims as Claims;
}

// Is this person switched on and allowed on the LEGO site? Asked of the database each time.
export async function canOpen(token: string): Promise<boolean> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/can_open`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ p_site: SITE }),
  });
  if (!res.ok) throw new Error(`can_open ${res.status}`);
  return (await res.json()) === true;
}

// The whole check: "ok", "signed-out" (no valid sign-in) or "not-allowed".
export async function check(req: Request, withAccess = true): Promise<{ state: "ok" | "signed-out" | "not-allowed"; claims?: Claims }> {
  const token = accessToken(req);
  const claims = await verify(token);
  if (!claims) return { state: "signed-out" };
  if (withAccess && !(await canOpen(token!))) return { state: "not-allowed", claims };
  return { state: "ok", claims };
}
