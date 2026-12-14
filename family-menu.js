// The "Signed in as … ▾" badge in the header, with a menu of the family's ortner-family.com sites.
// Adapted from the tracker's public/family-menu.js (github.com/aortner-code/ortner-assist); the
// preparedness site has the same menu. Keep FAMILY_SITES the same in all three (here it's in auth.js).
import { getClient, signOut as signOutHere, FAMILY_SITES } from "./auth.js";

const SITE = "lego";

const CSS = `
.fam { position: relative; }
.fam[hidden] { display: none; }
.fam-btn { display: flex; align-items: center; gap: 7px; font: inherit; font-size: .82rem; color: var(--text-primary); background: var(--bg-secondary); border: 1px solid var(--border); border-radius: 99px; padding: 4px 11px; white-space: nowrap; cursor: pointer; }
.fam-btn:hover, .fam-btn[aria-expanded="true"] { border-color: var(--text-primary); }
.fam-dot { width: 8px; height: 8px; border-radius: 50%; background: #2E9E63; flex: none; }
.fam-caret { font-size: .7rem; opacity: .7; }
.fam-menu { position: absolute; right: 0; top: calc(100% + 8px); z-index: 50; width: 300px; max-width: calc(100vw - 24px); background: var(--bg-secondary); color: var(--text-primary); border: 1px solid var(--border); border-radius: 14px; box-shadow: 0 12px 32px rgba(0,0,0,.18); padding: 8px; text-align: left; }
.fam-menu[hidden] { display: none; }
.fam-head { font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; opacity: .6; padding: 6px 10px 4px; }
.fam-menu hr { border: 0; border-top: 1px solid var(--border); margin: 6px 4px; }
.fam-item { display: block; width: 100%; text-align: left; font: inherit; font-size: .95rem; color: var(--text-primary); background: none; border: 0; border-radius: 10px; padding: 8px 10px; text-decoration: none; cursor: pointer; }
.fam-item:hover { background: var(--bg-tertiary); }
.fam-item small { display: block; font-size: .78rem; opacity: .75; margin-top: 1px; }
.fam-item[aria-current="page"] { background: var(--bg-tertiary); }
.fam-here { margin-left: 8px; font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #2E7D52; }
.fam-out { color: #B23A30; }
@media (max-width: 520px) { .fam-who { display: none; } }
`;


const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export function mountFamilyMenu(sb, signOut) {
  const top = document.querySelector(".header-controls");
  if (!top || document.getElementById("fam")) return;
  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.append(style);

  const wrap = document.createElement("div");
  wrap.className = "fam";
  wrap.id = "fam";
  wrap.hidden = true;
  wrap.innerHTML = `
    <button type="button" class="fam-btn" aria-haspopup="true" aria-expanded="false" aria-controls="fam-menu">
      <span class="fam-dot" aria-hidden="true"></span><span><span class="fam-who">Signed in as </span><b class="fam-name"></b></span>
      <span class="fam-caret" aria-hidden="true">▾</span>
    </button>
    <div class="fam-menu" id="fam-menu" hidden>
      <div class="fam-head">Family sites</div>
      <div class="fam-sites"></div>
      <hr>
      <a class="fam-item fam-people" href="https://assist.ortner-family.com/#people" hidden>People and access</a>
      <a class="fam-item" href="https://assist.ortner-family.com/#account">My account</a>
      <button type="button" class="fam-item fam-out" title="Signs you out of every ortner-family.com site on this device">Sign out of all family sites</button>
    </div>`;
  top.append(wrap);

  const btn = wrap.querySelector(".fam-btn");
  const menu = wrap.querySelector(".fam-menu");
  const setOpen = (open) => { menu.hidden = !open; btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", (e) => { e.stopPropagation(); setOpen(menu.hidden); });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("click", (e) => { if (!menu.hidden && !wrap.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setOpen(false); btn.focus(); } });
  wrap.querySelector(".fam-out").addEventListener("click", async () => { setOpen(false); await signOut(); });

  const LAST = "fam:account"; // shown at once and offline, then confirmed
  const show = (a) => {
    if (!a) { wrap.hidden = true; return; }
    wrap.querySelector(".fam-name").textContent = a.name;
    wrap.querySelector(".fam-people").hidden = !a.admin;
    const allowed = new Set(a.sites || [SITE]);
    wrap.querySelector(".fam-sites").innerHTML = FAMILY_SITES.filter((s) => s.open || allowed.has(s.site)).map((s) =>
      `<a class="fam-item" href="${s.site === SITE ? "/" : s.url}" ${s.site === SITE ? 'aria-current="page"' : ""}>
         <b>${esc(s.name)}</b>${s.site === SITE ? '<span class="fam-here">You are here</span>' : ""}
         <small>${esc(s.url.replace(/^https:\/\/|\/$/g, ""))} · ${esc(s.note)}</small></a>`).join("");
    wrap.hidden = false;
  };

  async function refresh(session) {
    if (!session) { try { localStorage.removeItem(LAST); } catch {} setOpen(false); return show(null); }
    try { const last = JSON.parse(localStorage.getItem(LAST) || "null"); if (last?.id === session.user.id) show(last); } catch {}
    const [{ data: p }, { data: rows }] = await Promise.all([
      sb.from("profiles").select("name, role, active").eq("id", session.user.id).maybeSingle(),
      sb.from("site_access").select("site").eq("user_id", session.user.id),
    ]);
    if (!p || !p.active) return show(null); // switched off: nothing to offer
    const a = {
      id: session.user.id,
      name: (p.name || session.user.email || "").slice(0, 40),
      admin: p.role === "admin",
      sites: (rows || []).map((r) => r.site),
    };
    try { localStorage.setItem(LAST, JSON.stringify(a)); } catch {}
    show(a);
  }

  sb.auth.onAuthStateChange((_event, s) => { setTimeout(() => refresh(s).catch(() => {}), 0); });
  sb.auth.getSession().then(({ data }) => refresh(data.session)).catch(() => {});
}

// Mount on load; signing out sends you to the sign-in page.
getClient().then((sb) => mountFamilyMenu(sb, async () => { await signOutHere(); location.href = "/signin/"; })).catch(() => {});
