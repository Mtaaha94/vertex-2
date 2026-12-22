# Phase 16 AI crawler and indexing audit

**Date:** 2026-12-22. Live response checks were read-only; policy code is in `server.ts`.

## Owner-approved policy preserved

| Agents | Public paths | `/admin`, `/api/` | Source |
| --- | --- | --- | --- |
| Googlebot, Bingbot, Applebot | Allowed | Disallowed | `GET /robots.txt` groups |
| OAI-SearchBot, ChatGPT-User | Allowed | Disallowed | OpenAI groups |
| Claude-SearchBot, Claude-User | Allowed | Disallowed | Anthropic groups |
| PerplexityBot, Perplexity-User | Allowed | Disallowed | Perplexity groups |
| GPTBot, Google-Extended, ClaudeBot, Applebot-Extended | Disallowed | Disallowed by root rule | Training/product opt-out groups |

No crawler permission was changed. OpenAI [documents separate OAI-SearchBot and GPTBot controls](https://developers.openai.com/api/docs/bots); ChatGPT-User is user-initiated and its robots treatment can differ. Google's [generative AI controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) distinguish Google Search AI features from `Google-Extended` controls for other products. The current opt-out is an owner choice, not a technical defect.

## Live checks and limits

- On 2026-12-22, `/robots.txt`, `/sitemap.xml`, and `/llms.txt` returned 200. The sitemap contained **41 URLs**. Every listed URL returned 200, had a matching canonical and indexable robots meta tag, included SSR `<main>` content, and contained parseable JSON-LD.
- `/admin` returned `X-Robots-Tag: noindex, nofollow`; `/api/health` returned the same. `robots.txt` disallows both private path families. An authenticated security test is separate from robots policy; robots rules do not enforce access control.
- The local production build after the canonical fix emitted `https://theappsvertex.com` in the homepage, service page, robots sitemap line, sitemap locations and llms links. Article 01 publication verification passed against the built server.
- No crawl-log, Cloudflare firewall, bot challenge, Search Console, Bing Webmaster Tools, or actual search-index data was available. HTTP success from this audit client does not prove that every named crawler can reach the site or that a search engine indexes it.

## Action

After deployment, validate a sample of verified crawler user agents and IPs against hosting/CDN logs and webmaster-tool fetch tests. Investigate any 403/429/5xx or challenge response. Do not loosen the approved training-crawler policy as a troubleshooting shortcut.
