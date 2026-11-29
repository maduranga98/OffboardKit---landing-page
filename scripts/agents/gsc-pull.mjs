// Pulls 28 days of Google Search Console data for the analyst agent.
// Dependency-free: signs a service-account JWT with node:crypto and calls the REST API.
// Output (git-ignored): agents/state/gsc/latest.json
//
// Env: GSC_SERVICE_ACCOUNT_JSON  service-account key (JSON string)
//      GSC_SITE_URL              e.g. "sc-domain:offboardset.com" or "https://offboardset.com/"
// Without credentials it writes { status: "not_configured" } and exits 0 so the rest of the run continues.
import { createSign } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { ROOT } from "./lib/posts.mjs";

const OUT = join(ROOT, "agents/state/gsc/latest.json");
const SITE = process.env.GSC_SITE_URL || "sc-domain:offboardset.com";
const DAY_MS = 86_400_000;

const write = (payload) => {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, `${JSON.stringify({ generatedAt: new Date().toISOString(), site: SITE, ...payload }, null, 2)}\n`);
};

const rawKey = process.env.GSC_SERVICE_ACCOUNT_JSON;
if (!rawKey) {
  write({ status: "not_configured", message: "GSC_SERVICE_ACCOUNT_JSON is not set; the analyst has no search data yet." });
  console.log("agents:gsc — not configured (skipping)");
  process.exit(0);
}

const b64 = (value) => Buffer.from(value).toString("base64url");
const round = (n, digits = 1) => Math.round(n * 10 ** digits) / 10 ** digits;

async function accessToken(account) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64(
    JSON.stringify({
      iss: account.client_email,
      scope: "https://www.googleapis.com/auth/webmasters.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const signature = createSign("RSA-SHA256").update(`${header}.${claim}`).sign(account.private_key).toString("base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claim}.${signature}`,
    }),
  });
  if (!res.ok) throw new Error(`token request failed (${res.status}): ${await res.text()}`);
  return (await res.json()).access_token;
}

async function query(token, body) {
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`;
  const res = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`searchAnalytics failed (${res.status}): ${await res.text()}`);
  return (await res.json()).rows ?? [];
}

/** Rough share of clicks a result at this position usually earns; used only to flag weak titles. */
const expectedCtr = (position) => (position <= 1.5 ? 0.28 : position <= 2.5 ? 0.15 : position <= 3.5 ? 0.1 : position <= 5 ? 0.06 : 0.03);

try {
  const token = await accessToken(JSON.parse(rawKey));
  const end = new Date(Date.now() - 2 * DAY_MS); // Search Console data lags ~2 days
  const start = new Date(end.getTime() - 27 * DAY_MS);
  const range = { startDate: start.toISOString().slice(0, 10), endDate: end.toISOString().slice(0, 10) };

  const [byDate, byPage, byQueryPage] = await Promise.all([
    query(token, { ...range, dimensions: ["date"], rowLimit: 100 }),
    query(token, { ...range, dimensions: ["page"], rowLimit: 500 }),
    query(token, { ...range, dimensions: ["query", "page"], rowLimit: 5000 }),
  ]);

  const stat = (row) => ({ clicks: row.clicks, impressions: row.impressions, ctr: round(row.ctr * 100, 2), position: round(row.position) });
  const queryRows = byQueryPage.map((row) => ({ query: row.keys[0], page: row.keys[1], ...stat(row) }));

  write({
    status: "ok",
    range,
    totals: {
      clicks: byDate.reduce((n, r) => n + r.clicks, 0),
      impressions: byDate.reduce((n, r) => n + r.impressions, 0),
    },
    byDate: byDate.map((row) => ({ date: row.keys[0], clicks: row.clicks, impressions: row.impressions })),
    pages: byPage.slice(0, 200).map((row) => ({ page: row.keys[0], ...stat(row) })),
    topQueries: [...queryRows].sort((a, b) => b.impressions - a.impressions).slice(0, 150),
    // Positions 8-30 with real impressions: the cheapest wins (improve the page or add a supporting post).
    strikingDistance: queryRows
      .filter((r) => r.position >= 8 && r.position <= 30 && r.impressions >= 10)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 100),
    // Top-10 positions that earn fewer clicks than typical: a title/description rewrite candidate.
    lowCtr: queryRows
      .filter((r) => r.position <= 10 && r.impressions >= 50 && r.ctr / 100 < expectedCtr(r.position) * 0.6)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 50),
  });
  console.log(`agents:gsc — ok (${range.startDate} to ${range.endDate}, ${queryRows.length} query/page rows)`);
} catch (error) {
  write({ status: "error", message: String(error.message ?? error) });
  console.warn(`agents:gsc — failed: ${error.message ?? error}`);
}
