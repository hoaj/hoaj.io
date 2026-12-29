# hoaj.io

The landing page at https://hoaj.io: hoaj's sites, blog and the [agent marketplace](https://github.com/hoaj/agent-marketplace).

GitHub Pages serves this repo at `hoaj.io` (see `CNAME`). It is a project site, not the user site, so other repos' pages stay on `hoaj.github.io`. The marketplace has no page of its own: `agent-marketplace/index.html` redirects the old `hoaj.io/agent-marketplace/` to its repo.

## Front page

`https://hoaj.io/` sends the visitor to `/da/` or `/en/`: the language they chose last, else the browser's (Danish, or English for every other language). Both are `_layouts/home.html`, with their words in `da/index.html` and `en/index.html`.

The catalog of websites and Agent Plugins is `_data/catalog.yml`, with a line in each language: add a new site or plugin there. A plugin that is in the marketplace but not in the file is listed anyway, last, with the marketplace's English description.

## Apify Actors

`https://hoaj.io/apify/` (English only: Apify's users are worldwide) lists hoaj's Apify Actors, each with its price, its Store page, its open-source CLI and that CLI's issues; the front page lists them too, under "Apify Actors". Both read `actors` in `_data/catalog.yml`: a new Actor, or a new price, is an entry there (the publish-actor and maintain-actor skills of https://github.com/hoaj/apify-actors say when). The Apify profile's website points to the page.

Apify shows an Actor's id as `hoaj.io/<name>`, which reads like an address on this site: `404.html` sends `hoaj.io/<name>` to the Store page of the Actor in `actors` whose `url` ends in `/hoaj.io/<name>`, so a new Actor needs nothing more.

## Blog

Each post is a markdown file with `title` and `description` in its front matter, one per language with the same file name:

| File | Address |
| --- | --- |
| `_posts/da/<YYYY-MM-DD>-<slug>.md` | `https://hoaj.io/da/blog/<slug>/` |
| `_posts/en/<YYYY-MM-DD>-<slug>.md` | `https://hoaj.io/en/blog/<slug>/` |

The two versions link to each other; a post in one language only works too. On `main`, GitHub Pages builds them with Jekyll and lists them on the front page in the same language (a post in one language is on both). A post dated in the future is not shown. The look is `_layouts/post.html`. `blog/agent-interface/index.html` redirects the first post's old address.

## Domains

DNS for `hoaj.io` is at One.com (registrar and nameservers).

| Name | Record | Points to |
| --- | --- | --- |
| `hoaj.io` | A / AAAA | GitHub Pages |
| `www.hoaj.io` | CNAME | `hoaj.github.io` |
| `boligher.hoaj.io` | CNAME + TXT `_railway-verify.boligher` | Railway, project `boligher`, service `web` |
| `oekonomi.hoaj.io` | CNAME + TXT `_railway-verify.oekonomi` | Railway, project `bankmcp`, service `privatoekonomi` (private: not in `_data/catalog.yml`) |

To add a site: `railway domain <name>.hoaj.io --service <service>` prints the CNAME and TXT records; add both in One.com's DNS panel for `hoaj.io`, then add it to `_data/catalog.yml`.

## Analytics

Cloudflare Web Analytics, site `hoaj.io` (token `61da34ccbf7548349f350077aaa6c5ab`), which counts every `*.hoaj.io` host. hoaj.io is not proxied by Cloudflare, so nothing injects the beacon: each site loads it itself, only on `*.hoaj.io` hosts if it also has a Cloudflare-proxied domain (where Cloudflare injects it):

```html
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "61da34ccbf7548349f350077aaa6c5ab"}'></script>
```

A site with a Content-Security-Policy must allow `https://static.cloudflareinsights.com` in `script-src` and `https://cloudflareinsights.com` in `connect-src`.

### Visits page

`https://hoaj.io/analytics/` shows each day's visits to boligher and hvaskerder, the latter as a series for each city (press a city's name over the chart to see it alone, on its own scale), without visits Cloudflare flags as bots and without Linux (on boligher.dk mostly scrapers Cloudflare does not flag). It is not linked from the front page and asks search engines not to index it.

The numbers are live: on load the page asks the Cloudflare Worker `hoaj-analytics` (https://hoaj-analytics.hoaj.workers.dev, code in `worker/`) for today and the 7 days before it, and lays them over the saved days. The Worker asks Cloudflare for each day on its own, since a range of days comes back as a rough sample, and at most every 5 minutes; it holds the same token as its secret `CLOUDFLARE_API_TOKEN`. Deploy it from `worker/` with `npx wrangler deploy`. Its list of sites must match the script's. A new city of hvaskerder goes into both lists and into `apps` and `colors` in `analytics/index.html`; Cloudflare counts every host on hvaskerder.dk under one site, so a city is told by its host.

The workflow `.github/workflows/analytics.yml` runs `.github/scripts/analytics.py` each morning (and on demand from the Actions tab): it asks Cloudflare's GraphQL API for yesterday's visits and commits them to `_data/analytics.json`, which the page reads when GitHub Pages builds it. It needs the repo secret `CLOUDFLARE_ANALYTICS_TOKEN`, the account API token `claude-code analytics read` (Account Analytics Read only). Cloudflare keeps a day exact for only about a week, then a 1-in-10 sample, so the file is the exact record: the script never asks again for a day older than a week that the file already has. The Cloudflare sites that make up each series are listed at the top of the script.
