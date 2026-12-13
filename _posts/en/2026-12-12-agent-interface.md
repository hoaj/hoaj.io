---
title: Most apps lack an agent interface
description: An AI agent is only as good as the tools and context it gets. So I built a skill that generates a CLI/MCP wrapper for a website.
---

An AI agent is only as good as the tools and context it gets.

Yet most of the apps I use every day lack an agent interface. CLIs and MCP servers already exist, and [WebMCP](https://developer.chrome.com/docs/ai/webmcp) is on its way, but I rarely come across them. Instead, my agent has to use the browser, and that is still a slow process.

So I built a skill that generates a CLI/MCP wrapper for a website. As in good MCP tool design, the skill starts from use cases: you perform the actions you want the site to do for you, and the skill turns those actions into commands that AI agents or other systems can use. Every wrapper is checked automatically every day, and a cloud agent can fix the code itself when a site changes.

So far, the skill has led to a number of personal plugins, plus two websites that get their data through the wrappers: [boligher.dk](https://boligher.dk) (rental homes in Copenhagen) and [kbh.hvaskerder.dk](https://kbh.hvaskerder.dk) (what's on in Copenhagen).

The skill is here: [github.com/hoaj/site-cli-creator](https://github.com/hoaj/site-cli-creator)

The skill works reliably, but you shouldn't have to build an agent interface yourself.

If companies don't offer an agent interface themselves, their users, both customers and employees, will find their own way. That way rarely takes user experience, security, terms, upselling or server load into account.

It will soon be much easier to offer an agent interface. Once WebMCP is out of its trial phase, companies can reuse their frontend logic with relatively little effort.

I hope companies prioritise agent interfaces before it's too late. Google Search is already [moving from searching to acting on the user's behalf](https://blog.google/products-and-platforms/products/search/book-travel-ai-mode/).
