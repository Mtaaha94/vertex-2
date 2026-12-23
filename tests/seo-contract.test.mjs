import assert from 'node:assert/strict';
import test from 'node:test';
import { BRAND } from '../src/config/brand.ts';
import { STATIC_ROUTE_SEO } from '../src/data/seo.ts';
import { resolveRouteSeo, buildSeoSchemaGraph } from '../src/data/schema.ts';
import { renderRouteBodyHtml } from '../src/data/ssrHtml.ts';
import { SERVICES } from '../src/data/services.ts';
import { INDUSTRIES } from '../src/data/industries.ts';
import { SHOWCASE_PROJECTS } from '../src/data/projects.ts';
import { INSIGHTS } from '../src/data/insights.ts';

const origin = BRAND.canonicalOrigin;
const paths = [
  ...Object.keys(STATIC_ROUTE_SEO).filter((path) => !STATIC_ROUTE_SEO[path].noindex && path !== '/404'),
  ...SERVICES.map((service) => `/services/${service.slug}`),
  ...INDUSTRIES.filter((industry) => industry.fullPage).map((industry) => `/industries/${industry.slug}`),
  ...SHOWCASE_PROJECTS.map((project) => `/projects/${project.slug}`),
  ...INSIGHTS.map((article) => `/insights/${article.slug}`),
];

test('public routes have unique canonical metadata, one H1 and consistent schema URLs', () => {
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    const seo = resolveRouteSeo(path);
    assert.equal(seo.path, path, `route resolution: ${path}`);
    assert.ok(seo.title.includes(BRAND.name), `brand in title: ${path}`);
    assert.ok(seo.description.length >= 60, `description too short: ${path}`);
    assert.ok(!seo.noindex, `public route marked noindex: ${path}`);
    const graph = buildSeoSchemaGraph(seo, origin)['@graph'];
    assert.equal(new Set(graph.map((item) => item['@id'])).size, graph.length, `duplicate schema IDs: ${path}`);
    const page = graph.find((item) => item['@type'] === 'WebPage');
    assert.equal(page?.url, `${origin}${path}`);
    const html = renderRouteBodyHtml(seo);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `H1 count: ${path}`);
  }
});

test('published article dates and related links remain internally consistent', () => {
  const serviceSlugs = new Set(SERVICES.map((service) => service.slug));
  const articleSlugs = new Set(INSIGHTS.map((article) => article.slug));
  for (const article of INSIGHTS) {
    const path = `/insights/${article.slug}`;
    const seo = resolveRouteSeo(path);
    const graph = buildSeoSchemaGraph(seo, origin)['@graph'];
    const posting = graph.find((item) => item['@type'] === 'BlogPosting');
    assert.ok(posting, `missing BlogPosting: ${path}`);
    assert.equal(posting.datePublished, article.isoDate);
    if (article.updatedIsoDate > article.isoDate) {
      assert.equal(posting.dateModified, article.updatedIsoDate);
    } else {
      assert.ok(!('dateModified' in posting), `unsubstantiated modified date: ${path}`);
    }
    const html = renderRouteBodyHtml(seo);
    assert.ok(html.includes(`datetime="${article.isoDate}"`), `missing visible publication date: ${path}`);
    for (const slug of article.relatedServiceSlugs) assert.ok(serviceSlugs.has(slug), `missing service ${slug}: ${path}`);
    for (const slug of article.relatedSlugs) assert.ok(articleSlugs.has(slug), `missing article ${slug}: ${path}`);
  }
});

test('article bylines match the Organization author in structured data', () => {
  for (const article of INSIGHTS) {
    const path = `/insights/${article.slug}`;
    const graph = buildSeoSchemaGraph(resolveRouteSeo(path), origin)['@graph'];
    const posting = graph.find((item) => item['@type'] === 'BlogPosting');
    const author = graph.find((item) => item['@id'] === posting?.author?.['@id']);
    assert.equal(article.attribution, BRAND.name, `visible attribution: ${path}`);
    assert.equal(author?.['@type'], 'Organization', `author type: ${path}`);
    assert.equal(author?.name, article.attribution, `author name: ${path}`);
    assert.ok(renderRouteBodyHtml(resolveRouteSeo(path)).includes(`By ${BRAND.name} · Published`), `server-rendered byline: ${path}`);
  }
});

test('important public pages have an internal HTML link from another public page', () => {
  const linkedPaths = new Set();
  for (const path of paths) {
    const html = renderRouteBodyHtml(resolveRouteSeo(path));
    for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
      linkedPaths.add(match[1].split('?')[0].split('#')[0]);
    }
  }
  for (const path of paths) {
    if (path === '/') continue;
    assert.ok(linkedPaths.has(path), `no discoverable link: ${path}`);
  }
});
