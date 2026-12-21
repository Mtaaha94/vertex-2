import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { INSIGHTS } from '../src/data/insights.ts';
import { ARTICLE_01_CONTENT } from '../src/data/article01Content.ts';
import { renderInsightMarkdown } from '../src/data/insightMarkdown.ts';

const slug = 'dedicated-development-team-vs-fixed-scope-agency';
const path = `/insights/${slug}`;
const imagePath = `/images/insights/${slug}.webp`;
const base = process.env.ARTICLE_TEST_ORIGIN || 'http://127.0.0.1:3001';
const article = INSIGHTS.filter((item) => item.slug === slug);
assert.equal(article.length, 1, 'Article 01 must have one live entry');
assert.equal(new Set(INSIGHTS.map((item) => item.slug)).size, INSIGHTS.length, 'Insight slugs must be unique');
assert.equal(new Set(INSIGHTS.map((item) => item.title.toLowerCase())).size, INSIGHTS.length, 'Insight titles must be unique');
assert.equal(new Set(INSIGHTS.map((item) => item.seoTitle.toLowerCase())).size, INSIGHTS.length, 'Insight SEO titles must be unique');
assert.ok(!readFileSync('src/data/insights.ts', 'utf8').includes("from './drafts/"), 'Production insights must not import draft-only modules');
const olderDraft = readFileSync('docs/seo/drafts/ARTICLE-02-DEDICATED-TEAM-VS-FIXED-SCOPE.md', 'utf8');
assert.ok(olderDraft.includes('DRAFT ONLY'));
assert.ok(!INSIGHTS.some((item) => item.title === 'Dedicated Development Team vs. Fixed-Scope Software Agency: Choosing the Right Delivery Model'), 'Older duplicate must remain unpublished');
assert.equal(article[0].isoDate, '2026-12-15');
assert.equal(article[0].updatedIsoDate, '2026-12-15');
assert.equal(article[0].featuredImage?.src, imagePath);
assert.equal(article[0].featuredImage?.width, 1672);
assert.equal(article[0].featuredImage?.height, 941);
assert.equal(article[0].faqs.length, 5);
const table = article[0].sections.find((section) => section.comparisonTable)?.comparisonTable;
assert.equal(table?.rows.length, 10);

const draft = readFileSync('docs/seo/drafts/ARTICLE-01-CANONICAL-DRAFT.md', 'utf8').replace(/\r\n/g, '\n');
assert.ok(draft.includes(article[0].title));
assert.ok(draft.includes(`**SEO title:** ${article[0].seoTitle}`));
assert.ok(draft.includes(`**Meta description:** ${article[0].seoDescription}`));
const intro = draft.split('## Direct answer\n')[1].split('### Key takeaways\n')[0].trim().split(/\n\s*\n/);
assert.equal(article[0].directAnswerMarkdown, intro[0]);
assert.equal(article[0].leadParagraph, intro[1]);
assert.equal(article[0].directAnswer, intro[0].replace(/\*\*/g, ''));
for (const faq of article[0].faqs) assert.ok(draft.includes(`### ${faq.question}\n\n${faq.answer}`), `FAQ changed: ${faq.question}`);
for (const row of table.rows) assert.ok(draft.includes(`| ${row.join(' | ')} |`), `Table row changed: ${row[0]}`);
assert.equal(ARTICLE_01_CONTENT.bodyMarkdown, article[0].bodyMarkdown);
const renderedBody = renderInsightMarkdown(article[0].bodyMarkdown, article[0].bodyTableCaption);
assert.equal((renderedBody.match(/<h3>/g) || []).length, 5);
assert.equal((renderedBody.match(/<tbody><tr>/g) || []).length, 1);
assert.equal((renderedBody.match(/<tr>/g) || []).length, 11);
for (const link of ['/faq', '/pricing', '/services/custom-software', '/start-a-project']) {
  assert.ok(renderedBody.includes(`href="${link}"`), `Internal link missing: ${link}`);
  assert.equal((await fetch(`${base}${link}`)).status, 200, `Internal link does not resolve: ${link}`);
}

const image = readFileSync(`public${imagePath}`);
assert.equal(statSync(`dist${imagePath}`).size, image.length);
assert.equal(image.length, 190554);
assert.equal(createHash('sha256').update(image).digest('hex').toUpperCase(), '2548F80183CBECEB7F7DCDFBF57259685C931C0028F672314DD98A109C5DE760');
assert.deepEqual(readFileSync(`dist${imagePath}`), image);

const pageResponse = await fetch(`${base}${path}`);
assert.equal(pageResponse.status, 200);
assert.equal(pageResponse.headers.get('x-robots-tag'), null, 'Public article must not receive a noindex response header');
const html = await pageResponse.text();
const main = html.match(/<main>[\s\S]*?<\/main>/)?.[0] || '';
assert.equal((main.match(/<h1(?:\s|>)/g) || []).length, 1);
assert.ok(main.includes(`<h1>${article[0].title}</h1>`));
assert.ok(main.includes(renderedBody));
assert.equal((main.match(/<tr>/g) || []).length, 11);
assert.equal((main.match(/<h3>/g) || []).length, 5);
assert.ok(main.includes(`src="${imagePath}"`));
assert.ok(main.includes('width="1672" height="941" loading="eager" fetchpriority="high"'));
assert.ok(html.includes(`<title>${article[0].seoTitle}</title>`));
assert.ok(html.includes(`content="${article[0].seoDescription}"`));
assert.ok(html.includes(`rel="canonical" href="${base}${path}"`));
assert.ok(html.includes('name="robots" content="index, follow"'));
assert.ok(html.includes(`property="og:image" content="${base}${imagePath}"`));
assert.ok(html.includes(`property="og:image:alt" content="${article[0].featuredImage.alt}"`));
assert.ok(html.includes(`name="twitter:image" content="${base}${imagePath}"`));
assert.ok(html.includes(`name="twitter:image:alt" content="${article[0].featuredImage.alt}"`));
assert.ok(html.includes('property="og:image:width" content="1672"'));
assert.ok(html.includes('property="og:image:height" content="941"'));

const jsonLd = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1];
assert.ok(jsonLd, 'JSON-LD missing');
const graph = JSON.parse(jsonLd)['@graph'];
const posting = graph.find((item) => item['@type'] === 'BlogPosting');
assert.equal(posting?.headline, article[0].title);
assert.equal(posting?.datePublished, article[0].isoDate);
assert.equal(posting?.image.url, `${base}${imagePath}`);
assert.equal(posting?.image.width, 1672);
assert.equal(posting?.image.height, 941);
const faqPage = graph.find((item) => item['@type'] === 'FAQPage');
assert.equal(faqPage?.mainEntity.length, 5);
for (let i = 0; i < 5; i++) {
  assert.equal(faqPage.mainEntity[i].name, article[0].faqs[i].question);
  assert.equal(faqPage.mainEntity[i].acceptedAnswer.text, article[0].faqs[i].answer);
}

const indexResponse = await fetch(`${base}/insights`);
assert.equal(indexResponse.status, 200);
const indexHtml = await indexResponse.text();
assert.equal((indexHtml.match(new RegExp(`<h2><a href="${path}"`, 'g')) || []).length, 1);
assert.ok(indexHtml.includes(`src="${imagePath}" alt="${article[0].featuredImage.alt}" width="1672" height="941" loading="lazy"`));
const sitemapResponse = await fetch(`${base}/sitemap.xml`);
assert.equal(sitemapResponse.status, 200);
assert.equal(((await sitemapResponse.text()).match(new RegExp(`${path}<`, 'g')) || []).length, 1);
const llmsResponse = await fetch(`${base}/llms.txt`);
assert.equal(llmsResponse.status, 200);
assert.ok((await llmsResponse.text()).includes(`${base}${path}`));
const assetResponse = await fetch(`${base}${imagePath}`);
assert.equal(assetResponse.status, 200);
assert.ok(assetResponse.headers.get('content-type')?.includes('image/webp'));
assert.equal((await assetResponse.arrayBuffer()).byteLength, image.length);

const adminResponse = await fetch(`${base}/admin`);
assert.equal(adminResponse.status, 200);
assert.equal(adminResponse.headers.get('x-robots-tag'), 'noindex, nofollow');
assert.ok((await adminResponse.text()).includes('name="robots" content="noindex, nofollow"'));
const healthResponse = await fetch(`${base}/api/health`);
assert.equal(healthResponse.status, 200);
assert.equal(healthResponse.headers.get('x-robots-tag'), 'noindex, nofollow');
assert.equal(healthResponse.headers.get('cache-control'), 'no-store');
const protectedResponse = await fetch(`${base}/api/admin/leads`);
assert.equal(protectedResponse.status, 401);
assert.equal(protectedResponse.headers.get('x-robots-tag'), 'noindex, nofollow');
const robotsResponse = await fetch(`${base}/robots.txt`);
assert.equal(robotsResponse.status, 200);
const robots = await robotsResponse.text();
assert.ok(robots.includes('Disallow: /admin'));
assert.ok(robots.includes('Disallow: /api/'));

console.log('Article 01 publication checks passed: single entry, draft parity, 10-row table, five FAQs, SSR, metadata, JSON-LD, sitemap, asset, and private-route protections.');
