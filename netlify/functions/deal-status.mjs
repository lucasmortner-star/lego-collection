// Moves a Possible Buys listing to another status ("Considering", "Passed", "Bought", "New")
// by committing the change to deals-data.js on GitHub; Netlify then redeploys the site.
// Needs one environment variable in Netlify (Site configuration > Environment variables):
//   GITHUB_TOKEN   fine-grained token with Contents: read & write on lucasmortner-star/lego-collection
const REPO = 'lucasmortner-star/lego-collection';
const FILE = 'deals-data.js';
const STATUSES = ['New', 'Considering', 'Offered', 'Bought', 'Passed'];

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'POST only' });
  const { GITHUB_TOKEN } = process.env;
  if (!GITHUB_TOKEN) return json(500, { error: 'Not set up yet: GITHUB_TOKEN is missing in Netlify.' });
  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'Bad request' }); }
  const { id, status, reason } = body || {};
  if (!/^[a-z0-9-]+$/i.test(id || '') || !STATUSES.includes(status)) return json(400, { error: 'Bad id or status' });

  const api = `https://api.github.com/repos/${REPO}/contents/${FILE}`;
  const headers = { authorization: `Bearer ${GITHUB_TOKEN}`, accept: 'application/vnd.github+json', 'user-agent': 'lego-collection-site' };
  for (let attempt = 0; attempt < 3; attempt++) {
    const cur = await fetch(`${api}?ref=main`, { headers });
    if (!cur.ok) return json(502, { error: `GitHub read failed (${cur.status})` });
    const meta = await cur.json();
    let text = Buffer.from(meta.content, 'base64').toString('utf8');

    // Find this listing's object and its status line. Listings are written two ways:
    // JS style (id: "…") and JSON style ("id": "…", the daily check's format). Keep each one's style.
    let at = text.indexOf(`"id": "${id}"`);
    const js = at < 0;
    if (js) at = text.indexOf(`id: "${id}"`);
    if (at < 0) return json(404, { error: 'Listing not found' });
    const nextEntry = text.indexOf('\n  {', at);
    const end = nextEntry < 0 ? text.length : nextEntry;
    const entry = text.slice(at, end);
    const indent = (entry.match(/\n(\s+)"?status"?:/) || [, '    '])[1];
    const key = k => js ? `${k}: ` : `"${k}": `;
    const keyRe = k => js ? `${k}: ` : `"${k}": `;
    const statusRe = new RegExp(`${keyRe('status')}"([A-Za-z]+)"`);
    const m = entry.match(statusRe);
    if (!m) return json(500, { error: 'No status on that listing' });
    const statusLine = `${key('status')}"${status}"`;
    let updated = entry.replace(m[0], statusLine);
    // Set a field: replace it if present, else add it on the line after status.
    const setField = (k, v) => {
      const re = new RegExp(`${keyRe(k)}"(?:[^"\\\\]|\\\\.)*"`);
      const val = `${key(k)}"${v}"`;
      updated = re.test(updated) ? updated.replace(re, val) : updated.replace(statusLine, `${statusLine},\n${indent}${val}`);
    };
    const today = new Date().toISOString().slice(0, 10);
    if (status === 'Passed') {
      const r = String(reason || '').trim().slice(0, 600).replace(/\\/g, '').replace(/"/g, '\\"').replace(/\s+/g, ' ');
      setField('passReason', r || 'Passed from the Possible Buys page.');
      setField('passedBy', 'Alex');
    }
    setField('statusChanged', today);
    text = text.slice(0, at) + updated + text.slice(end);

    const put = await fetch(api, {
      method: 'PUT', headers,
      body: JSON.stringify({
        message: `Possible Buys: move ${id} to ${status} (from the website)`,
        content: Buffer.from(text, 'utf8').toString('base64'),
        sha: meta.sha, branch: 'main'
      })
    });
    if (put.ok) return json(200, { ok: true, id, status });
    if (put.status !== 409 && put.status !== 422) return json(502, { error: `GitHub save failed (${put.status})` });
  }
  return json(409, { error: 'The list changed at the same time, try again' });
};
