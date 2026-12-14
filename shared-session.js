// One sign-in for every *.ortner-family.com site.
// Supabase normally keeps its session in each site's own localStorage, so you'd sign in once per
// site. This storage keeps it in a cookie for the whole of .ortner-family.com instead, so signing in
// (or out) on any family site does it on all of them. The same file is in the tracker
// (github.com/aortner-code/ortner-assist), the preparedness site (aortner-code/ready90-family) and the
// LEGO site (lucasmortner-star/lego-collection): change them together.
//
// The session is base64url JSON split over cookies "<key>.0", "<key>.1", … (browsers cap one cookie
// at about 4 KB). Each site's gate reads the same cookies on the server.
const ON_FAMILY_DOMAIN = /(^|\.)ortner-family\.com$/.test(location.hostname);
const ATTRS =
  "; Path=/; SameSite=Lax" +
  (ON_FAMILY_DOMAIN ? "; Domain=.ortner-family.com" : "") +
  (location.protocol === "https:" ? "; Secure" : "");
const MAX_AGE = 180 * 24 * 3600; // Supabase renews the session on every visit; this just outlasts that
const CHUNK = 3000;
const MAX_CHUNKS = 6;

const enc = (s) => {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const dec = (s) => {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

function readCookies() {
  const out = {};
  for (const part of document.cookie.split(/;\s*/)) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i)] = part.slice(i + 1);
  }
  return out;
}
function write(name, value, maxAge) {
  document.cookie = `${name}=${value}; Max-Age=${maxAge}${ATTRS}`;
}

function getCookie(key) {
  const all = readCookies();
  let joined = "";
  for (let i = 0; i < MAX_CHUNKS && all[`${key}.${i}`]; i++) joined += all[`${key}.${i}`];
  if (!joined) return null;
  try { return dec(joined); } catch { return null; }
}
function setCookie(key, value) {
  const data = enc(value);
  const parts = Math.ceil(data.length / CHUNK);
  for (let i = 0; i < MAX_CHUNKS; i++) {
    if (i < parts) write(`${key}.${i}`, data.slice(i * CHUNK, (i + 1) * CHUNK), MAX_AGE);
    else if (readCookies()[`${key}.${i}`] !== undefined) write(`${key}.${i}`, "", 0);
  }
}
function removeCookie(key) {
  const all = readCookies();
  for (let i = 0; i < MAX_CHUNKS; i++) if (all[`${key}.${i}`] !== undefined) write(`${key}.${i}`, "", 0);
}

export const sharedStorage = {
  getItem(key) {
    const v = getCookie(key);
    if (v !== null) return v;
    // A sign-in saved the old way (this site's localStorage): move it into the shared cookie.
    try {
      const old = localStorage.getItem(key);
      if (old !== null) { setCookie(key, old); localStorage.removeItem(key); }
      return old;
    } catch { return null; }
  },
  setItem(key, value) { setCookie(key, value); },
  removeItem(key) {
    removeCookie(key);
    try { localStorage.removeItem(key); } catch {}
  },
};
