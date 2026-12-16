// Live visits for hoaj.io/analytics: today and the 7 days before it (UTC days) for each app,
// from Cloudflare Web Analytics, without visits Cloudflare flags as bots and without Linux.
// Cloudflare still has these days exact. The apps' sites are the same as in
// .github/scripts/analytics.py: change both together.

const ACCOUNT = "951153eafd24861bdaa92f255f7d26e0";
const HOAJ_IO = "545e17a01204496691198bafbe21007e"; // site hoaj.io counts every *.hoaj.io host
const APPS = {
  boligher: [
    { siteTag: "190c7b0f8b5648e2b29f402e7e6cb78e" }, // boligher.dk
  ],
  hvaskerder: [
    { siteTag: "0c5b24de4351471998780230bc8610a2" }, // kbh.hvaskerder.dk
    { siteTag: "20a2f1a5008f4c36a528e6853614e2e3" }, // kbh.hvornu.dk
    { siteTag: "a4cef9ff18304585a158c55384fc897a" }, // cphtoday.dk
    { siteTag: HOAJ_IO, requestHost: "cph-events.hoaj.io" },
  ],
};
const DAYS = 8;
const FRESH_MS = 5 * 60_000; // Cloudflare is asked at most every 5 minutes per Worker instance

const names = Object.keys(APPS);
const QUERY = `query($account: String!, ${names.map(a => `$${a}: AccountRumPageloadEventsAdaptiveGroupsFilter_InputObject!`).join(", ")}) {
  viewer { accounts(filter: {accountTag: $account}) {
    ${names.map(a => `${a}: rumPageloadEventsAdaptiveGroups(limit: 100, filter: $${a}) { sum { visits } dimensions { date } }`).join("\n    ")}
  } }
}`;

let cached; // { at, body }

async function visits(token) {
  const today = new Date().toISOString().slice(0, 10);
  const first = new Date(Date.now() - (DAYS - 1) * 86_400_000).toISOString().slice(0, 10);
  const variables = { account: ACCOUNT };
  for (const [a, sources] of Object.entries(APPS)) {
    variables[a] = { date_geq: first, date_leq: today, bot: 0, userAgentOs_neq: "Linux", OR: sources };
  }
  const response = await fetch("https://api.cloudflare.com/client/v4/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables }),
  });
  const answer = await response.json();
  if (answer.errors?.length) throw new Error(JSON.stringify(answer.errors));
  const groups = answer.data.viewer.accounts[0];
  const body = { today };
  for (const a of names) {
    body[a] = {};
    for (let t = Date.parse(first); t <= Date.parse(today); t += 86_400_000) body[a][new Date(t).toISOString().slice(0, 10)] = 0;
    for (const g of groups[a]) body[a][g.dimensions.date] = g.sum.visits;
  }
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
