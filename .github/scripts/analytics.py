#!/usr/bin/env python3
"""Writes _data/analytics.json: each site's visits per day from Cloudflare Web Analytics.

A visit counts when Cloudflare does not flag it as a bot and it does not come from Linux
(on boligher.dk most Linux visits are scrapers Cloudflare does not flag).
Needs CLOUDFLARE_API_TOKEN, an account token with Account Analytics Read.

Cloudflare keeps a day exact for about a week, then only a 1-in-10 sample of it. So each run
asks for each of the last EXACT days on its own and keeps them; a day older than that is
never asked for again once the file has it. Days that were missing (the first run) come as
Cloudflare's estimates, a week at a time, and "estimated_before" in the file says up to when.
"""
import json
import os
import urllib.request
from datetime import date, timedelta

ACCOUNT = "951153eafd24861bdaa92f255f7d26e0"
HOAJ_IO = "545e17a01204496691198bafbe21007e"  # site hoaj.io counts every *.hoaj.io host
HVASKERDER = "0c5b24de4351471998780230bc8610a2"  # site hvaskerder.dk counts every city's host
SITES = {
    "boligher": [
        {"siteTag": "190c7b0f8b5648e2b29f402e7e6cb78e"},  # boligher.dk
    ],
    "kbh": [
        {"siteTag": HVASKERDER, "requestHost": "kbh.hvaskerder.dk"},  # since 2026-12-13
        {"siteTag": "20a2f1a5008f4c36a528e6853614e2e3"},  # kbh.hvornu.dk, before that
        {"siteTag": "a4cef9ff18304585a158c55384fc897a"},  # cphtoday.dk, before that
        {"siteTag": HOAJ_IO, "requestHost": "cph-events.hoaj.io"},
    ],
    "svendborg": [
        {"siteTag": HVASKERDER, "requestHost": "svendborg.hvaskerder.dk"},  # since 2026-12-26
    ],
    "aarhus": [
        {"siteTag": HVASKERDER, "requestHost": "aarhus.hvaskerder.dk"},  # since 2026-12-27
    ],
}
DAYS = 90  # Cloudflare answers at most 93 days back
EXACT = 7  # the last days, asked for one at a time while Cloudflare still has them exact
WEEK = 7  # older days come a week at a time
FILE = "_data/analytics.json"
QUERY = """query($account: String!, $filter: AccountRumPageloadEventsAdaptiveGroupsFilter_InputObject!) {
  viewer { accounts(filter: {accountTag: $account}) {
    rumPageloadEventsAdaptiveGroups(limit: 100, filter: $filter) { sum { visits } dimensions { date } }
  } }
}"""


def visits(sources, first, last):
    """Visits per day from first to last (dates as YYYY-MM-DD), summed over sources."""
    variables = {
        "account": ACCOUNT,
        "filter": {"date_geq": first, "date_leq": last, "bot": 0, "userAgentOs_neq": "Linux", "OR": sources},
    }
    request = urllib.request.Request(
        "https://api.cloudflare.com/client/v4/graphql",
        data=json.dumps({"query": QUERY, "variables": variables}).encode(),
        headers={"Authorization": "Bearer " + os.environ["CLOUDFLARE_API_TOKEN"], "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(request) as response:
        answer = json.load(response)
    if answer.get("errors"):
        raise SystemExit(answer["errors"])
    groups = answer["data"]["viewer"]["accounts"][0]["rumPageloadEventsAdaptiveGroups"]
    return {g["dimensions"]["date"]: g["sum"]["visits"] for g in groups}


def dates(first, last):
    return [(first + timedelta(days=i)).isoformat() for i in range((last - first).days + 1)]


def main():
    try:
        with open(FILE) as f:
            data = json.load(f)
    except FileNotFoundError:
        data = {}
    yesterday = date.today() - timedelta(days=1)  # only whole days (UTC)
    first_exact = yesterday - timedelta(days=EXACT - 1)
    data.setdefault("estimated_before", first_exact.isoformat())
    for site, sources in SITES.items():
        days = data.setdefault(site, {})
        start = yesterday - timedelta(days=DAYS - 1)
        while start < first_exact:
            end = min(start + timedelta(days=WEEK - 1), first_exact - timedelta(days=1))
            missing = [d for d in dates(start, end) if d not in days]
            if missing:
                counts = visits(sources, start.isoformat(), end.isoformat())
                for d in missing:
                    days[d] = counts.get(d, 0)
            start = end + timedelta(days=1)
        for d in dates(first_exact, yesterday):
            days[d] = visits(sources, d, d).get(d, 0)
        data[site] = dict(sorted(days.items()))
    with open(FILE, "w") as f:
        json.dump(data, f, indent=1)
        f.write("\n")


main()
