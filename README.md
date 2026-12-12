# hoaj.io

The landing page at https://hoaj.io: hoaj's sites, blog and the [agent marketplace](https://github.com/hoaj/agent-marketplace).

GitHub Pages serves this repo at `hoaj.io` (see `CNAME`). It is a project site, not the user site, so other repos' pages stay on `hoaj.github.io`: the marketplace is at https://hoaj.github.io/agent-marketplace/, and `agent-marketplace/index.html` here redirects the old `hoaj.io/agent-marketplace/` to it.

## Blog

Each post is a markdown file with `title` and `description` in its front matter, one per language with the same file name:

| File | Address |
| --- | --- |
| `_posts/da/<YYYY-MM-DD>-<slug>.md` | `https://hoaj.io/da/blog/<slug>/` |
| `_posts/en/<YYYY-MM-DD>-<slug>.md` | `https://hoaj.io/en/blog/<slug>/` |

The two versions link to each other; a post in one language only works too. On `main`, GitHub Pages builds them with Jekyll and lists them on the front page, in English when there is an English version. A post dated in the future is not shown. The look is `_layouts/post.html`. `blog/agent-interface/index.html` redirects the first post's old address.

## Domains

DNS for `hoaj.io` is at One.com (registrar and nameservers).

| Name | Record | Points to |
| --- | --- | --- |
| `hoaj.io` | A / AAAA | GitHub Pages |
| `www.hoaj.io` | CNAME | `hoaj.github.io` |
| `boligher.hoaj.io` | CNAME + TXT `_railway-verify.boligher` | Railway, project `boligher`, service `web` |
| `oekonomi.hoaj.io` | CNAME + TXT `_railway-verify.oekonomi` | Railway, project `bankmcp`, service `privatoekonomi` (private: no card in `index.html`) |

To add a site: `railway domain <name>.hoaj.io --service <service>` prints the CNAME and TXT records; add both in One.com's DNS panel for `hoaj.io`, then add a card to `index.html`.

## Analytics

Cloudflare Web Analytics, site `hoaj.io` (token `61da34ccbf7548349f350077aaa6c5ab`), which counts every `*.hoaj.io` host. hoaj.io is not proxied by Cloudflare, so nothing injects the beacon: each site loads it itself, only on `*.hoaj.io` hosts if it also has a Cloudflare-proxied domain (where Cloudflare injects it):

```html
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "61da34ccbf7548349f350077aaa6c5ab"}'></script>
```

A site with a Content-Security-Policy must allow `https://static.cloudflareinsights.com` in `script-src` and `https://cloudflareinsights.com` in `connect-src`.
