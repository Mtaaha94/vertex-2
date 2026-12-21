import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { INSIGHTS } from '../src/data/insights.ts';
import { renderInsightInline, renderInsightMarkdown } from '../src/data/insightMarkdown.ts';
import { renderRouteBodyHtml } from '../src/data/ssrHtml.ts';

const hipaaSlug = 'hipaa-compliant-healthcare-software-development';
const hipaaDraft = readFileSync('docs/seo/ARTICLE-HIPAA-COMPLIANT-HEALTHCARE-SOFTWARE-DRAFT.md', 'utf8');
const sourceRegister = readFileSync('docs/seo/ARTICLE-HIPAA-RESEARCH-SOURCES.md', 'utf8');
const hipaaBody = hipaaDraft.slice(hipaaDraft.indexOf('HIPAA planning brings'));
const hipaaCaption = /\*\*Proposed safeguard table caption:\*\* (.+?)[ \t]*\r?$/m.exec(hipaaDraft)?.[1];
const apiSlug = 'business-api-integration-development-guide';
const apiDraft = readFileSync('docs/seo/drafts/ARTICLE-API-INTEGRATION-BUSINESS-GUIDE-DRAFT.md', 'utf8');
const apiBody = apiDraft.slice(apiDraft.indexOf('Business API integration connects'));
const apiCaptions = /\*\*Proposed table captions, in table order:\*\* `([^`]+)`; `([^`]+)`/.exec(apiDraft)?.slice(1);
const apiSourceRegister = readFileSync('docs/seo/ARTICLE-API-INTEGRATION-RESEARCH-SOURCES.md', 'utf8');

test('unpublished API guide associates two distinct captions with their own tables', () => {
  assert.equal(INSIGHTS.filter((article) => article.slug === apiSlug).length, 0);
  assert.deepEqual(apiCaptions, [
    'Business API integration planning worksheet: decisions to document before implementation.',
    'Comparison of request/response APIs, polling, webhooks and queued workflows.',
  ]);
  const rendered = renderInsightMarkdown(apiBody, undefined, apiCaptions);
  const tables = rendered.match(/<table>[\s\S]*?<\/table>/g) || [];
  assert.equal(tables.length, 2);
  assert.ok(tables[0].startsWith(`<table><caption>${apiCaptions[0]}</caption>`));
  assert.ok(tables[0].includes('<th scope="col">Decision to record</th>'));
  assert.ok(tables[0].includes('<th scope="row">Workflow and object</th>'));
  assert.equal((tables[0].match(/<th scope="row">/g) || []).length, 7);
  assert.ok(!tables[0].includes(apiCaptions[1]));
  assert.ok(tables[1].startsWith(`<table><caption>${apiCaptions[1]}</caption>`));
  assert.ok(tables[1].includes('<th scope="col">Request/response API</th>'));
  assert.ok(tables[1].includes('<th scope="row">Trigger</th>'));
  assert.equal((tables[1].match(/<th scope="row">/g) || []).length, 6);
  assert.ok(!tables[1].includes(apiCaptions[0]));
  assert.equal((rendered.match(/class="insight-table-scroll"/g) || []).length, 2);
  assert.equal((rendered.match(/role="region"/g) || []).length, 2);
  assert.equal((rendered.match(/<h3>/g) || []).length, 5);
});

test('unpublished API guide retains approved metadata, FAQs, links and registered citations', () => {
  assert.match(apiDraft, /^# Business API Integration: Architecture, Development and Best Practices\r?$/m);
  assert.match(apiDraft, /\*\*Proposed canonical slug:\*\* `\/insights\/business-api-integration-development-guide`/);
  assert.match(apiDraft, /\*\*Proposed SEO title:\*\* Business API Integration Guide \| The Apps Vertex/);
  assert.ok(apiDraft.includes('**Proposed meta description:** Learn how to plan, design and implement business API integrations, connect third-party platforms, handle data synchronization and build reliable integration workflows.'));
  assert.match(apiDraft, /\*\*Proposed category:\*\* Backend Systems/);
  assert.match(apiDraft, /\*\*Editorial attribution:\*\* The Apps Vertex Engineering Editorial/);
  assert.equal((apiDraft.match(/^# /gm) || []).length, 1);
  assert.equal((apiBody.match(/^### .+\?\r?$/gm) || []).length, 5);
  const citations = [...apiBody.matchAll(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g)];
  assert.equal(citations.length, 19);
  assert.equal(new Set(citations.map((match) => match[2])).size, 18);
  for (const [, label, url] of citations) {
    assert.ok(apiSourceRegister.includes(url), `Source not registered: ${url}`);
    assert.ok(label && !label.startsWith('http'), `Citation lacks descriptive text: ${url}`);
  }
  assert.equal(citations.filter((match) => match[2] === 'https://spec.openapis.org/oas/v3.2.1.html').length, 2);
  const rendered = renderInsightMarkdown(apiBody, undefined, apiCaptions);
  assert.equal((rendered.match(/<h3>[^<]+\?<\/h3>\n<p>[^<]+<\/p>/g) || []).length, 5);
  for (const path of ['/insights/modern-enterprise-software-architecture', '/insights/designing-reliable-nodejs-apis', '/services/cloud-devops', '/services/backend-api-development', '/services/custom-software', '/start-a-project']) {
    assert.ok(rendered.includes(`href="${path}"`), `Internal link missing: ${path}`);
  }
  assert.equal((rendered.match(/target="_blank" rel="noopener noreferrer"/g) || []).length, 19);
});

test('explicit caption list leaves unmatched tables uncaptained instead of reusing a legacy caption', () => {
  const markdown = '| A | B |\n| --- | --- |\n| one | two |\n\n| C | D |\n| --- | --- |\n| three | four |';
  const rendered = renderInsightMarkdown(markdown, 'Legacy caption', ['First table']);
  const tables = rendered.match(/<table>[\s\S]*?<\/table>/g) || [];
  assert.equal(tables.length, 2);
  assert.ok(tables[0].includes('<caption>First table</caption>'));
  assert.ok(!tables[1].includes('<caption>'));
  assert.ok(!rendered.includes('Legacy caption'));
});

test('SSR uses the same two-caption Markdown output for a temporary unpublished fixture', () => {
  const baseline = INSIGHTS.find((article) => article.slug === 'dedicated-development-team-vs-fixed-scope-agency');
  assert.ok(baseline && apiCaptions);
  const fixture = {
    ...baseline,
    slug: apiSlug,
    title: 'Temporary API integration rendering fixture',
    bodyMarkdown: apiBody,
    bodyTableCaption: undefined,
    bodyTableCaptions: apiCaptions,
    sections: [],
    faqs: [],
    relatedSlugs: [],
    references: [],
  };
  INSIGHTS.push(fixture);
  try {
    const rendered = renderInsightMarkdown(apiBody, undefined, apiCaptions);
    const ssr = renderRouteBodyHtml({ path: `/insights/${apiSlug}`, title: fixture.seoTitle, description: fixture.seoDescription });
    assert.ok(ssr.includes(rendered));
    assert.equal((ssr.match(/<caption>/g) || []).length, 2);
    assert.equal((ssr.match(/<h1(?:\s|>)/g) || []).length, 1);
  } finally {
    INSIGHTS.splice(INSIGHTS.indexOf(fixture), 1);
  }
  assert.equal(INSIGHTS.filter((article) => article.slug === apiSlug).length, 0);
});

test('unpublished HIPAA draft renders every approved reference and its own table caption', () => {
  assert.ok(hipaaCaption);
  assert.equal(INSIGHTS.filter((article) => article.slug === hipaaSlug).length, 0);
  const links = [...hipaaBody.matchAll(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g)];
  assert.equal(links.length, 31);
  assert.equal(new Set(links.map((match) => match[2])).size, 15);
  for (const [, label, url] of links) {
    assert.ok(sourceRegister.includes(url), `Source not registered: ${url}`);
    assert.ok(label && !label.startsWith('http'), `Source lacks descriptive text: ${url}`);
  }
  const rendered = renderInsightMarkdown(hipaaBody, hipaaCaption);
  assert.equal((rendered.match(/target="_blank" rel="noopener noreferrer"/g) || []).length, 31);
  assert.equal((rendered.match(/<table>/g) || []).length, 1);
  assert.ok(rendered.includes(`<caption>${hipaaCaption}</caption>`));
  assert.equal((hipaaBody.match(/^### .*\?\r?$/gm) || []).length, 5);
  assert.ok(!rendered.includes('Dedicated team vs fixed scope: detailed comparison'));
  for (const [, label, url] of links) {
    const anchor = renderInsightInline(`[${label}](${url})`);
    assert.ok(rendered.includes(anchor), `Citation not rendered: ${label}`);
  }
  for (const path of ['/industries/healthcare', '/services/custom-software', '/services/backend-api-development', '/services/cloud-devops', '/contact', '/privacy-policy']) {
    assert.ok(rendered.includes(`href="${path}"`), `Internal link missing: ${path}`);
  }
  assert.ok(!rendered.includes('href="javascript:'));
});

test('Article 01 keeps its ten-row caption and SSR parity', () => {
  const article = INSIGHTS.find((item) => item.slug === 'dedicated-development-team-vs-fixed-scope-agency');
  assert.ok(article?.bodyMarkdown);
  assert.equal(article.bodyTableCaption, article.sections.find((section) => section.comparisonTable)?.comparisonTable?.caption);
  const rendered = renderInsightMarkdown(article.bodyMarkdown, article.bodyTableCaption);
  assert.ok(rendered.includes(`<caption>${article.bodyTableCaption}</caption>`));
  assert.equal((rendered.match(/<caption>/g) || []).length, 1);
  assert.equal((rendered.match(/<tr>/g) || []).length, 11);
  const ssr = renderRouteBodyHtml({ path: `/insights/${article.slug}`, title: article.seoTitle, description: article.seoDescription });
  assert.ok(ssr.includes(rendered));
  assert.equal((ssr.match(/<h1(?:\s|>)/g) || []).length, 1);
  assert.equal((ssr.match(/<h3>/g) || []).length, 5);
});

test('uncaptained tables do not inherit another article caption; unsafe links stay text', () => {
  const rendered = renderInsightMarkdown('| Topic | Value |\n| --- | --- |\n| A | B |');
  assert.ok(rendered.includes('<table><thead>'));
  assert.ok(!rendered.includes('<caption>'));
  assert.ok(!rendered.includes('Dedicated team vs fixed scope'));
  assert.ok(renderInsightInline('[unsafe](javascript:alert(1))').includes('[unsafe](javascript:alert(1))'));
  assert.ok(renderInsightInline('[local](/faq)').includes('<a href="/faq">local</a>'));
});

test('published insight reference lists keep descriptive labels and safe external links in SSR', () => {
  const article = INSIGHTS.find((item) => item.references.length > 0);
  assert.ok(article);
  const ssr = renderRouteBodyHtml({ path: `/insights/${article.slug}`, title: article.seoTitle, description: article.seoDescription });
  for (const reference of article.references) {
    assert.ok(ssr.includes(`href="${reference.url}" target="_blank" rel="noopener noreferrer">${reference.label}</a>`));
  }
});
