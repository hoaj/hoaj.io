// Live visits for hoaj.io/analytics: today and the 7 days before it (UTC days) for each site,
// from Cloudflare Web Analytics, without visits Cloudflare flags as bots and without Linux.
// Cloudflare still has these days exact, but answers a range of days from a sample, so each day
// is asked for on its own (all in one request). The sites are the same as in
// .github/scripts/analytics.py: change both together.

const ACCOUNT = "951153eafd24861bdaa92f255f7d26e0";
const HOAJ_IO = "545e17a01204496691198bafbe21007e"; // site hoaj.io counts every *.hoaj.io host
const HVASKERDER = "0c5b24de4351471998780230bc8610a2"; // site hvaskerder.dk counts every city's host
const SITES = {
  boligher: [
    { siteTag: "190c7b0f8b5648e2b29f402e7e6cb78e" }, // boligher.dk
  ],
  kbh: [
    { siteTag: HVASKERDER, requestHost: "kbh.hvaskerder.dk" },
    { siteTag: "20a2f1a5008f4c36a528e6853614e2e3" }, // kbh.hvornu.dk
    { siteTag: "a4cef9ff18304585a158c55384fc897a" }, // cphtoday.dk
    { siteTag: HOAJ_IO, requestHost: "cph-events.hoaj.io" },
  ],
  svendborg: [{ siteTag: HVASKERDER, requestHost: "svendborg.hvaskerder.dk" }],
  aarhus: [{ siteTag: HVASKERDER, requestHost: "aarhus.hvaskerder.dk" }],
};
const DAYS = 8;
const FRESH_MS = 5 * 60_000; // Cloudflare is asked at most every 5 minutes per Worker instance

const names = Object.keys(SITES);
const keys = names.flatMap(a => Array.from({ length: DAYS }, (_, i) => a + i)); // boligher0 is the first day
const QUERY = `query($account: String!, ${keys.map(k => `$${k}: AccountRumPageloadEventsAdaptiveGroupsFilter_InputObject!`).join(", ")}) {
  viewer { accounts(filter: {accountTag: $account}) {
    ${keys.map(k => `${k}: rumPageloadEventsAdaptiveGroups(limit: 1, filter: $${k}) { sum { visits } }`).join("\n    ")}
  } }
}`;

let cached; // { at, body }

async function visits(token) {
  const now = Date.now();
  const days = Array.from({ length: DAYS }, (_, i) => new Date(now - (DAYS - 1 - i) * 86_400_000).toISOString().slice(0, 10));
  const variables = { account: ACCOUNT };
  for (const [a, sources] of Object.entries(SITES)) {
    days.forEach((d, i) => (variables[a + i] = { date_geq: d, date_leq: d, bot: 0, userAgentOs_neq: "Linux", OR: sources }));
  }
  const response = await fetch("https://api.cloudflare.com/client/v4/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables }),
  });
  const answer = await response.json();
  if (answer.errors?.length) throw new Error(JSON.stringify(answer.errors));
  const groups = answer.data.viewer.accounts[0];
  const body = { today: days.at(-1) };
  for (const a of names) body[a] = Object.fromEntries(days.map((d, i) => [d, groups[a + i][0]?.sum.visits ?? 0]));
  return JSON.stringify(body);
}

export default {
  async fetch(request, env) {
    const headers = { "Access-Control-Allow-Origin": "*", "Cache-Control": "max-age=300" };
    try {
      if (!cached || Date.now() - cached.at > FRESH_MS) cached = { at: Date.now(), body: await visits(env.CLOUDFLARE_API_TOKEN) };
      return new Response(cached.body, { headers: { ...headers, "Content-Type": "application/json" } });
    } catch (error) {
      return new Response(String(error), { status: 502, headers });
    }
  },
};
