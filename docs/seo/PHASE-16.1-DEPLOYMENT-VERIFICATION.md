# Phase 16.1 — production deployment verification

**Checked:** 2026-12-22. **Production:** https://theappsvertex.com. **Status: NOT DEPLOYED — OWNER ACTION REQUIRED.**

The official canonical domain is `https://theappsvertex.com`, as specified by the owner and recorded in `BRAND.canonicalOrigin`. A live HTTP check found the previous Organization JSON-LD still publishing `"legalName":"The Apps Vertex"` on the homepage. Phase 16 removes that property. The live site therefore does not yet demonstrate deployment of the Phase 16 source. No deployment or production setting was changed during this verification.

## Pending Phase 16 patch

| Purpose | Files pending in the working tree |
| --- | --- |
| Pin production SSR, metadata, discovery files, and browser canonicals to the official origin | `src/config/brand.ts`, `server.ts`, `src/components/SeoHead.tsx` |
| Remove the unverified registered `legalName` claim from Organization JSON-LD while keeping the visible brand wording | `src/data/schema.ts`, `src/components/Footer.tsx`, `src/pages/PrivacyPolicyPage.tsx`, `src/pages/TermsPage.tsx` |
| Update Article 01's local publication check for the official canonical origin | `scripts/check-article01-publication.mjs` |
| Publish the Phase 16 audit trail and this verification | Ten `docs/seo/PHASE-16-*.md` reports and this file |

`git diff` shows no Phase 16 edits to the crawler-policy groups, article records or drafts, contact/RFP handlers, lead persistence, CRM, authentication, or security middleware. The Phase 16 source no longer defines or emits `BRAND.legalName`; the Organization schema uses the display `name` only. The existing 9 search/retrieval crawler groups remain allowed on public pages, while 4 training crawler groups remain disallowed. The seven published insight entries and unpublished healthcare, fintech, and API integration drafts were not edited by this patch.

The **whole working tree is not a Phase 16-only diff**. Separate uncommitted changes exist in `.env.example`, `rfpAttachments.ts`, `scripts/run-server.mjs`, `src/pages/HomePage.tsx`, `src/pages/ServicesPage.tsx`, and new service artwork under `public/images/` and `src/components/ServiceArtwork.tsx`; `tests/lead-mail.test.mjs` is also untracked. These must be reviewed and handled separately. No files were staged at this check. Do not use `git add .` or `git commit -a` for the Phase 16 deployment.

## Repository verification

| Check | Result on 2026-12-22 |
| --- | --- |
| `npm.cmd run lint` | Passed |
| `npm.cmd run build` | Passed; Vite reported a non-failing large client chunk advisory |
| `npm.cmd run test:security` | Passed, 2/2, including MongoDB-backed lead/session/login-throttle persistence; the first sandboxed attempt could not start its temporary local service, and the permitted rerun passed |
| `node --test tests/insight-rendering.test.mjs` | Passed, 8/8, including unpublished-draft boundaries and Article 01 rendering parity |
| `git diff --check` | Passed; Git reported only Windows line-ending notices |
| Article 01 local publication checker | Previously passed against the built local production server in Phase 16; not rerun in this Phase 16.1 check |

These results cover the current combined working tree. The security test exercises contact/RFP submission, stored leads, admin authentication, attachment access, login throttling, and persistence with an isolated temporary MongoDB instance. They do not authorize a production form submission or prove the separate unrelated working-tree changes are ready to deploy.

## Live baseline before owner deployment

Read-only requests to the live site on 2026-12-22 returned HTTP 200 with self-referencing canonicals for `/`, `/services/custom-software`, `/industries/healthcare`, and `/insights/dedicated-development-team-vs-fixed-scope-agency`. All four HTML pages still contained the old Organization `legalName` JSON-LD property. `robots.txt`, `sitemap.xml`, and `llms.txt` returned 200 and pointed at the official domain. The live `robots.txt` allowed Googlebot, Bingbot, Applebot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, and Perplexity-User on public pages; it disallowed `/admin` and `/api/` for them and blocked GPTBot, Google-Extended, ClaudeBot, and Applebot-Extended globally. `/admin` and `/api/health` returned `X-Robots-Tag: noindex, nofollow`; unauthenticated `/api/admin/leads` returned 401. Article 01's live HTML contained `BlogPosting` markup.

The response headers show **Cloudflare in front of Render**, and the repository README documents a single Node service with Render build command `npm install && npm run build` and start command `npm start`. There is no checked-in Render deployment manifest. The actual Render service linkage, deployed branch, environment variables, and automatic deploy policy must be confirmed in the owner dashboard. Do not change the production environment, CDN, MongoDB, or authentication configuration for this SEO patch.

## Owner deployment checklist

1. In the Render dashboard, confirm that this service is connected to `Mtaaha94/vertex-2`, deploys branch `main`, and uses the existing build/start commands (`npm install && npm run build`; `npm start`). Confirm required environment settings remain present without displaying their values. The local `main` branch matched its last-known `origin/main` at this check; fetch again before publishing.
2. In PowerShell from `F:\vertex`, review the branch and stage **only** the Phase 16 files below. Review the full staged diff and confirm it contains no unrelated files or secrets:

   ```powershell
   git fetch origin
   git status -sb
   git diff --cached --name-only
   git add -- scripts/check-article01-publication.mjs server.ts src/components/Footer.tsx src/components/SeoHead.tsx src/config/brand.ts src/data/schema.ts src/pages/PrivacyPolicyPage.tsx src/pages/TermsPage.tsx 'docs/seo/PHASE-16-*.md' 'docs/seo/PHASE-16.1-DEPLOYMENT-VERIFICATION.md'
   git diff --cached --check
   git diff --cached --stat
   git diff --cached
   ```

3. Only after that review, run the release checks and commit/push with the owner's approval. If `git fetch` shows new remote commits or staged files were already present, resolve/review those before committing. A push only triggers deployment if Render's automatic deploy is enabled; otherwise select the new commit with Render's **Manual Deploy** control.

   ```powershell
   npm.cmd run lint
   npm.cmd run build
   npm.cmd run test:security
   node --test tests/insight-rendering.test.mjs
   git commit -m "Phase 16 SEO canonical and schema updates"
   git push origin main
   ```

4. In Render, wait for the deploy of that exact commit to become healthy. Keep the existing Cloudflare settings. If the deploy fails, inspect Render build/runtime logs and keep the prior production version until resolved.

## Verification after the owner deploys

Run these read-only commands from PowerShell, then inspect the returned HTML/text. A successful deploy requires the **absence of `legalName` in Organization JSON-LD**; an official canonical alone does not prove the new source is live, because the old build already emitted it on the official host.

```powershell
$site = 'https://theappsvertex.com'
curl.exe -sS -I "$site/"
curl.exe -sS "$site/" | Select-String 'rel="canonical"|name="description"|application/ld\+json|legalName'
curl.exe -sS "$site/services/custom-software" | Select-String 'rel="canonical"|application/ld\+json|legalName'
curl.exe -sS "$site/industries/healthcare" | Select-String 'rel="canonical"|application/ld\+json|legalName'
curl.exe -sS "$site/robots.txt"
curl.exe -sS "$site/sitemap.xml" | Select-String 'https://theappsvertex.com/'
curl.exe -sS "$site/llms.txt" | Select-String 'https://theappsvertex.com/'
curl.exe -sS "$site/insights/dedicated-development-team-vs-fixed-scope-agency" | Select-String 'rel="canonical"|BlogPosting|FAQPage|legalName'
curl.exe -sS -I "$site/admin"
curl.exe -sS -I "$site/api/health"
curl.exe -sS -o NUL -w '%{http_code}' "$site/api/admin/leads"
```

Check the homepage title/description/canonical and parsed Organization, WebSite, and WebPage JSON-LD; the service and industry self-canonicals; the unchanged crawler groups and official sitemap URL in `robots.txt`; indexable URLs and official origin in `sitemap.xml`; official links in `llms.txt`; and Article 01's canonical, metadata, BlogPosting/FAQ JSON-LD, image, and sitemap entry. Confirm `/admin` and `/api/health` still carry `noindex, nofollow`, `/api/admin/leads` returns 401 without a session, and public pages remain available. Do not submit live contact or RFP forms merely for this SEO verification; use the isolated security tests and existing operational monitoring for write-path assurance.

Record the deployed commit, Render deploy ID, check time, response evidence, and any failures here after the owner deploys. Until that live check is complete, the status remains **NOT DEPLOYED — OWNER ACTION REQUIRED**.
