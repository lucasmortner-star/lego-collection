// The gate: every request to the LEGO site needs a family sign-in that may open this site
// (can_open('lego'), see netlify/shared/session.ts). Pages without one go to /signin/; other files
// (data, photos, PDFs, the deal-status function) get a 401. Copied from the preparedness site
// (aortner-code/ready90-family): the sign-in page and the few files it needs stay open.
import type { Config, Context } from "@netlify/edge-functions";
import { check } from "../shared/session.ts";

const isPage = (req: Request, path: string) =>
  path.endsWith("/") || path.endsWith(".html") || (req.headers.get("accept") || "").includes("text/html");

export default async (req: Request, context: Context) => {
  const url = new URL(req.url);
  const path = url.pathname;
  const page = isPage(req, path);
  let result;
  try {
    // Pages ask the database whether this person may open the site; files only need a genuine sign-in.
    result = await check(req, page);
  } catch {
    return new Response("Can't check your sign-in right now. Try again in a minute.", {
      status: 503, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }
  if (result.state === "ok") return context.next();
  if (!page) return new Response("Please sign in.", { status: 401, headers: { "cache-control": "no-store" } });
  const next = encodeURIComponent(path + url.search);
  const why = result.state === "not-allowed" ? "&why=denied" : "";
  return new Response(null, { status: 302, headers: { location: `/signin/?next=${next}${why}`, "cache-control": "no-store" } });
};

export const config: Config = {
  path: "/*",
  excludedPath: [
    "/signin", "/signin/", "/signin/*",
    "/auth.js", "/shared-session.js", "/supabase-config.js", "/vendor/*",
    "/favicon.ico", "/robots.txt",
  ],
};
