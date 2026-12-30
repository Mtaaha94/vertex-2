import { BRAND } from '../config/brand.ts';
import type { RouteSeoMeta } from './seo.ts';
import { SERVICES, TECHNOLOGIES_BY_DOMAIN } from './services.ts';
import { SHOWCASE_PROJECTS } from './projects.ts';
import { INSIGHTS } from './insights.ts';
import { renderInsightInline, renderInsightMarkdown } from './insightMarkdown.ts';
import {
  COST_DRIVERS,
  ENGAGEMENT_MODELS,
  ESTIMATION_DIRECT_ANSWER,
  FAQ_ITEMS,
  HOME_DIRECT_ANSWERS,
  TIMELINE_FACTORS,
} from './faqPricing.ts';
import {
  CUSTOM_SOFTWARE_VS_SAAS,
  FIXED_SCOPE_VS_DEDICATED_TEAM,
  FRONTEND_FRAMEWORKS_COMPARISON,
  MONOLITH_VS_MICROSERVICES,
  WEB_VS_MOBILE_APPLICATION,
  type ComparisonTableData,
} from './comparisons.ts';
import { ENGINEERING_COMMITMENTS, ENGINEERING_DISCIPLINES } from './team.ts';
import { INDUSTRIES } from './industries.ts';
import { SOLUTIONS } from './solutions.ts';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderComparisonTableHtml(data: ComparisonTableData): string {
  const rowsHtml = data.rows
    .map(
      (row) =>
        `<tr><th scope="row">${esc(row.dimension)}</th><td>${esc(row.optionA)}</td><td>${esc(row.optionB)}</td></tr>`
    )
    .join('');

  const optAList = data.whenOptionAFits.map((item) => `<li>${esc(item)}</li>`).join('');
  const optBList = data.whenOptionBFits.map((item) => `<li>${esc(item)}</li>`).join('');
  const linksList = data.relatedLinks
    .map((l) => `<li><a href="${esc(l.to)}">${esc(l.label)}</a></li>`)
    .join('');

  return `<section id="${esc(data.id)}">
  <h2>${esc(data.title)}</h2>
  <p>${esc(data.directAnswer)}</p>
  <table>
    <caption>${esc(data.title)} comparison table</caption>
    <thead><tr><th scope="col">Evaluation Factor</th><th scope="col">${esc(data.optionALabel)}</th><th scope="col">${esc(data.optionBLabel)}</th></tr></thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <h3>When ${esc(data.optionALabel)} Fits Best</h3><ul>${optAList}</ul>
  <h3>When ${esc(data.optionBLabel)} Fits Best</h3><ul>${optBList}</ul>
  <ul>${linksList}</ul>
</section>`;
}

function renderHeaderHtml(): string {
  return `<header>
  <a href="/">${esc(BRAND.name)}</a>
  <nav aria-label="Main navigation">
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/services">Services</a>
    <a href="/technology">Technology</a>
    <a href="/industries">Industries</a>
    <a href="/solutions">Solutions</a>
    <a href="/projects">Projects</a>
    <a href="/pricing">Pricing</a>
    <a href="/insights">Insights</a>
    <a href="/faq">FAQ</a>
    <a href="/contact">Contact</a>
    <a href="/start-a-project">Start a Project</a>
  </nav>
</header>`;
}

function renderFooterHtml(): string {
  const serviceLinks = SERVICES.map(
    (s) => `<li><a href="/services/${esc(s.slug)}">${esc(s.title)}</a></li>`
  ).join('');
  return `<footer>
  <p>${esc(BRAND.name)} — ${esc(BRAND.tagline)} Target Markets: ${esc(BRAND.targetMarkets.join(', '))}</p>
  <nav aria-label="Footer navigation">
    <ul>${serviceLinks}</ul>
    <ul>
      <li><a href="/about">About</a></li>
      <li><a href="/technology">Technology</a></li>
      <li><a href="/industries">Industries</a></li>
      <li><a href="/solutions">Solutions</a></li>
      <li><a href="/projects">Selected Projects &amp; Engineering Showcases</a></li>
      <li><a href="/pricing">Engagement Models</a></li>
      <li><a href="/faq">Engineering FAQ</a></li>
      <li><a href="/insights">Engineering Insights</a></li>
      <li><a href="/contact">Contact</a></li>
      <li><a href="/start-a-project">Start a Project</a></li>
      <li><a href="/privacy-policy">Privacy Policy</a></li>
      <li><a href="/terms-and-conditions">Terms and Conditions</a></li>
    </ul>
  </nav>
</footer>`;
}

function renderHomeMain(): string {
  const heroSrcSet = '/images/hero-engineering-studio-720.webp 720w, /images/hero-engineering-studio-960.webp 960w, /images/hero-engineering-studio.webp 1376w';
  const heroSizes = '(min-width: 1280px) 420px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)';
  const heroAlt = `${BRAND.name} software engineering environment and architecture workstation`;
  const servicesHtml = SERVICES.map(
    (s) =>
      `<li><a href="/services/${esc(s.slug)}">${esc(s.title)}</a>: ${esc(s.summary)}</li>`
  ).join('');
  const projectsHtml = SHOWCASE_PROJECTS.map(
    (p) =>
      `<article><h3><a href="/projects/${esc(p.slug)}">${esc(p.name)} — ${esc(p.subtitle)}</a></h3><p>${esc(p.classification)}</p><p>${esc(p.shortDescription)}</p></article>`
  ).join('');
  const insightsHtml = INSIGHTS.slice(0, 3)
    .map(
      (a) =>
        `<article><h3><a href="/insights/${esc(a.slug)}">${esc(a.title)}</a></h3><p>${esc(a.excerpt)}</p></article>`
    )
    .join('');
  const directQaHtml = HOME_DIRECT_ANSWERS.map(
    (qa) =>
      `<article><h3>${esc(qa.question)}</h3><p>${esc(qa.answer)}</p><p><a href="${esc(qa.linkTo)}">${esc(qa.linkLabel)}</a></p></article>`
  ).join('');

  return `<main>
  <section class="relative overflow-hidden bg-black text-white pt-14 pb-20 lg:py-28">
    <div class="relative max-w-[1380px] mx-auto px-5 sm:px-8">
      <div class="grid grid-cols-1 xl:grid-cols-12 items-center gap-10 xl:gap-0">
        <div class="xl:col-span-9 relative z-20">
          <h1>Scalable Digital Products — ${esc(BRAND.heroHeadline)}</h1>
          <p>${esc(BRAND.heroDescription)}</p>
          <p>${esc(BRAND.name)} is a global software engineering and digital product partner serving CTOs, founders, and enterprise technology teams across the USA, UK, UAE, Saudi Arabia, Qatar, Bahrain, Oman, and global markets.</p>
          <p><a href="/start-a-project">Discuss Your Project</a> | <a href="/projects">Explore Work</a></p>
        </div>
        <div class="xl:col-span-3 xl:-ml-44 relative z-10">
          <div class="relative rounded-[28px] overflow-hidden border border-white/15 aspect-[4/5] xl:h-[560px] xl:w-[420px] max-w-full bg-[#151414]" style="aspect-ratio:4/5;overflow:hidden">
            <picture class="block w-full h-full">
              <source srcset="${heroSrcSet}" sizes="${heroSizes}" type="image/webp" />
              <img src="/images/hero-engineering-studio.webp" sizes="${heroSizes}" alt="${esc(heroAlt)}" width="1376" height="768" loading="eager" fetchpriority="high" decoding="async" class="w-full h-full object-cover" style="display:block;width:100%;height:100%;object-fit:cover" />
            </picture>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section>
    <h2>Software Engineering Services</h2>
    <ul>${servicesHtml}</ul>
  </section>
  <section>
    <h2>Selected Software Projects &amp; Engineering Showcases</h2>
    ${projectsHtml}
  </section>
  <section>
    <h2>Insights for Modern Technology Leaders</h2>
    ${insightsHtml}
  </section>
  <section>
    <h2>Direct Answers About ${esc(BRAND.name)}</h2>
    ${directQaHtml}
  </section>
</main>`;
}

function renderAboutMain(): string {
  const techHtml = TECHNOLOGIES_BY_DOMAIN.map(
    (g) => `<div><h3>${esc(g.label)}</h3><p>${esc(g.items.join(', '))}</p></div>`
  ).join('');
  return `<main>
  <section>
    <h1>Redefining Digital Engineering for a Better Tomorrow.</h1>
    <p>${esc(BRAND.name)} is an international software engineering and digital product development partner specializing in custom software, web and mobile applications, enterprise ERP modernization, backend APIs, data engineering, cloud DevOps, UI/UX design, and applied AI systems for startups, SMBs, and global organizations.</p>
    <p>We collaborate directly with CTOs, CIOs, startup founders, and technology leaders across the USA, UK, UAE, Saudi Arabia, Qatar, Bahrain, Oman, and worldwide—turning complex operational rules and fragmented workflows into maintainable software platforms.</p>
    <p><a href="/services">Explore All 11 Services</a> | <a href="/start-a-project">Discuss Your Initiative</a></p>
  </section>
  <section>
    <h2>Built for Startups, SMBs &amp; Enterprise Teams</h2>
    <ul>
      <li>Startup Founders: Greenfield MVP architecture, rapid product validation, and clean React, Next.js, or Node.js foundations.</li>
      <li>Growing SMBs &amp; Mid-Market Firms: Custom operational software replacing manual spreadsheets and disconnected SaaS tools.</li>
      <li>Enterprise CTOs &amp; CIOs: Incremental legacy ERP modernization, scalable backend APIs, data pipelines, and dedicated engineering pods.</li>
    </ul>
  </section>
  <section>
    <h2>How Our Engineering Approach Differs</h2>
    <ul>
      <li>Direct Senior Architecture Access from discovery through production delivery.</li>
      <li>Zero Proprietary Lock-In &amp; Full Client IP ownership upon milestone settlement.</li>
      <li>Scope-Validated Proposals &amp; Honest Disclosures separating conceptual prototypes from client deployments.</li>
    </ul>
  </section>
  <section>
    <h2>Full-Stack Technology Capabilities</h2>
    ${techHtml}
  </section>
</main>`;
}

function renderServicesIndexMain(): string {
  const cards = SERVICES.map(
    (s) =>
      `<article><h2><a href="/services/${esc(s.slug)}">${esc(s.title)}</a></h2><p>${esc(s.summary)}</p><p>${esc(s.directAnswer)}</p></article>`
  ).join('');
  return `<main>
  <h1>Custom Software, AI &amp; Cloud Engineering Services.</h1>
  <p>End-to-end engineering capabilities designed for technical scalability, operational reliability, and clean product architecture.</p>
  ${cards}
</main>`;
}

function renderServiceDetailMain(slug: string): string {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return renderNotFoundMain();

  const challenges = service.challenges.map((c) => `<li>${esc(c)}</li>`).join('');
  const deliverables = service.deliverables.map((d) => `<li>${esc(d)}</li>`).join('');
  const useCases = service.useCases.map((u) => `<li>${esc(u)}</li>`).join('');
  const whenToConsider = service.whenToConsider.map((w) => `<li>${esc(w)}</li>`).join('');
  const considerations = service.implementationConsiderations
    .map((n) => `<li>${esc(n)}</li>`)
    .join('');
  const faqs = service.faqs
    .map((f) => `<article><h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p></article>`)
    .join('');
  const relatedServices = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug))
    .map((r) => `<li><a href="/services/${esc(r.slug)}">${esc(r.title)}</a></li>`)
    .join('');
  const relatedInsights = INSIGHTS.filter((a) => service.relatedInsightSlugs.includes(a.slug))
    .map((a) => `<li><a href="/insights/${esc(a.slug)}">${esc(a.title)}</a></li>`)
    .join('');

  let comparisonHtml = '';
  if (service.comparisonId === 'custom-software-vs-saas') {
    comparisonHtml = renderComparisonTableHtml(CUSTOM_SOFTWARE_VS_SAAS);
  } else if (service.comparisonId === 'web-vs-mobile-application') {
    comparisonHtml = renderComparisonTableHtml(WEB_VS_MOBILE_APPLICATION);
  }

  return `<main>
  <section>
    <h1>${esc(service.h1Title)}</h1>
    <p>${esc(service.heroStatement)}</p>
    <p><strong>Direct Summary:</strong> ${esc(service.directAnswer)}</p>
    <p>${esc(service.description)}</p>
    <p>${esc(service.approachOverview)}</p>
  </section>
  <section><h2>Business Challenges We Address</h2><ul>${challenges}</ul></section>
  <section><h2>What We Deliver</h2><ul>${deliverables}</ul></section>
  <section><h2>Common ${esc(service.shortTitle)} Use Cases</h2><ul>${useCases}</ul></section>
  <section><h2>When a Business Should Consider This Solution</h2><ul>${whenToConsider}</ul></section>
  <section><h2>Important Implementation Considerations</h2><ul>${considerations}</ul></section>
  ${comparisonHtml}
  <section><h2>${esc(service.shortTitle)} FAQ</h2>${faqs}</section>
  <section><h2>Related Services &amp; Guides</h2><ul>${relatedServices}${relatedInsights}</ul></section>
  <p><a href="/start-a-project?service=${esc(service.slug)}">Start ${esc(service.shortTitle)} Brief</a></p>
</main>`;
}

function renderPricingMain(): string {
  const modelsHtml = ENGAGEMENT_MODELS.map(
    (m) =>
      `<article><h2>${esc(m.title)}</h2><p>Best for: ${esc(m.bestFor)}</p><p>${esc(m.description)}</p><ul>${m.includes.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></article>`
  ).join('');
  const costHtml = COST_DRIVERS.map(
    (c) => `<li><strong>${esc(c.title)}:</strong> ${esc(c.detail)}</li>`
  ).join('');
  const timelineHtml = TIMELINE_FACTORS.map(
    (t) => `<li><strong>${esc(t.title)}:</strong> ${esc(t.detail)}</li>`
  ).join('');

  return `<main>
  <section>
    <h1>Transparent Software Engagement Structures.</h1>
    <p>${esc(ESTIMATION_DIRECT_ANSWER)}</p>
    ${modelsHtml}
  </section>
  ${renderComparisonTableHtml(FIXED_SCOPE_VS_DEDICATED_TEAM)}
  <section><h2>What Influences Software Project Cost</h2><ul>${costHtml}</ul></section>
  <section><h2>What Influences Delivery Timelines</h2><ul>${timelineHtml}</ul></section>
</main>`;
}

function renderFaqMain(): string {
  const faqsHtml = FAQ_ITEMS.map(
    (item) => `<article><h2>${esc(item.question)}</h2><p>${esc(item.answer)}</p></article>`
  ).join('');
  return `<main>
  <h1>Answers to Common Questions About Working With Us.</h1>
  <p>Clear guidance on software architecture, timelines, security, engagement models, and how ${esc(BRAND.name)} collaborates with global teams.</p>
  <section>${faqsHtml}</section>
</main>`;
}

function renderInsightsIndexMain(): string {
  const list = INSIGHTS.map(
    (a) =>
      `<article>${a.featuredImage ? `<a href="/insights/${esc(a.slug)}"><img src="${esc(a.featuredImage.src)}" alt="${esc(a.featuredImage.alt)}" width="${a.featuredImage.width}" height="${a.featuredImage.height}" loading="lazy" decoding="async" /></a>` : ''}<h2><a href="/insights/${esc(a.slug)}">${esc(a.title)}</a></h2><p>${esc(a.excerpt)}</p><p>${esc(a.directAnswer)}</p></article>`
  ).join('');
  return `<main>
  <h1>Software Engineering Insights &amp; Architecture Guides.</h1>
  ${list}
  <p><a href="/services">Explore All 11 Services</a> | <a href="/pricing">View Engagement Models</a> | <a href="/projects">Inspect Architecture Prototypes</a> | <a href="/start-a-project">Start a Project</a></p>
</main>`;
}

function renderInsightDetailMain(slug: string): string {
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) return renderNotFoundMain();

  const takeawaysHtml = article.articleTakeaways.map((t) => `<li>${esc(t)}</li>`).join('');
  const featuredImageHtml = article.featuredImage
    ? `<figure><img src="${esc(article.featuredImage.src)}"${article.featuredImage.srcSet ? ` srcset="${esc(article.featuredImage.srcSet)}"` : ''}${article.featuredImage.sizes ? ` sizes="${esc(article.featuredImage.sizes)}"` : ''} alt="${esc(article.featuredImage.alt)}" width="${article.featuredImage.width}" height="${article.featuredImage.height}" loading="eager" fetchpriority="high" decoding="async" /></figure>`
    : '';
  const sectionsHtml = article.bodyMarkdown ? `<div class="insight-markdown">${renderInsightMarkdown(article.bodyMarkdown, article.bodyTableCaption, article.bodyTableCaptions)}</div>` : article.sections
    .map(
      (s) =>
        `<section id="${esc(s.id)}"><h2>${esc(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}${s.comparisonTable ? `<div class="comparison-table-scroll" role="region" aria-label="${esc(s.comparisonTable.caption)}" tabindex="0" style="overflow-x:auto"><table><caption>${esc(s.comparisonTable.caption)}</caption><thead><tr>${s.comparisonTable.columns.map((column) => `<th scope="col">${esc(column)}</th>`).join('')}</tr></thead><tbody>${s.comparisonTable.rows.map(([factor, dedicated, fixed]) => `<tr><th scope="row">${esc(factor)}</th><td>${esc(dedicated)}</td><td>${esc(fixed)}</td></tr>`).join('')}</tbody></table></div>` : ''}${s.keyTakeaways ? `<ul>${s.keyTakeaways.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}</section>`
    )
    .join('');
  const exampleHtml = article.illustrativeExample
    ? `<section><h2>${esc(article.illustrativeExample.label)}</h2><p>${esc(article.illustrativeExample.scenario)}</p><p>${esc(article.illustrativeExample.architecturalPattern)}</p></section>`
    : '';
  let comparisonHtml = '';
  if (article.comparisonId === 'monolith-vs-microservices') {
    comparisonHtml = renderComparisonTableHtml(MONOLITH_VS_MICROSERVICES);
  } else if (article.comparisonId === 'react-angular-nextjs-comparison') {
    comparisonHtml = renderComparisonTableHtml(FRONTEND_FRAMEWORKS_COMPARISON);
  }
  const faqsHtml = (article.bodyMarkdown ? [] : article.faqs)
    .map((f) => `<article><h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p></article>`)
    .join('');
  const refsHtml = article.references
    .map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.label)}</a></li>`)
    .join('');
  const relServices = SERVICES.filter((s) => article.relatedServiceSlugs.includes(s.slug))
    .map((s) => `<li><a href="/services/${esc(s.slug)}">${esc(s.title)}</a></li>`)
    .join('');
  const relArticles = INSIGHTS.filter((a) => article.relatedSlugs.includes(a.slug))
    .map((a) => `<li><a href="/insights/${esc(a.slug)}">${esc(a.title)}</a></li>`)
    .join('');
  const primaryService = article.relatedServiceSlugs[0];
  const startBriefHref = primaryService
    ? `/start-a-project?service=${encodeURIComponent(primaryService)}`
    : '/start-a-project';

  return `<main>
  <article>
    <h1>${esc(article.title)}</h1>
    <p>By ${esc(article.attribution)} · Published <time datetime="${esc(article.isoDate)}">${esc(article.isoDate)}</time>${article.updatedIsoDate > article.isoDate ? ` · Updated <time datetime="${esc(article.updatedIsoDate)}">${esc(article.updatedIsoDate)}</time>` : ''}</p>
    ${featuredImageHtml}
    <p>${esc(article.excerpt)}</p>
    <section><h2>Direct Engineering Answer</h2><p>${article.directAnswerMarkdown ? renderInsightInline(article.directAnswerMarkdown) : esc(article.directAnswer)}</p>${article.leadParagraph ? `<p>${renderInsightInline(article.leadParagraph)}</p>` : ''}<ul>${takeawaysHtml}</ul></section>
    ${sectionsHtml}
    ${exampleHtml}
    ${comparisonHtml}
    ${faqsHtml ? `<section><h2>Frequently Asked Technical Questions</h2>${faqsHtml}</section>` : ''}
    ${refsHtml ? `<section><h2>Authoritative Technical References</h2><ul>${refsHtml}</ul></section>` : ''}
    ${relServices ? `<section><h2>Related Engineering Services</h2><ul>${relServices}</ul></section>` : ''}
    ${relArticles ? `<section><h2>Related Engineering Guides</h2><ul>${relArticles}</ul></section>` : ''}
    <p><a href="/insights">Back to All Insights</a> | <a href="/pricing">Compare Engagement Models</a> | <a href="${esc(startBriefHref)}">Discuss Architecture With Us</a></p>
  </article>
</main>`;
}
function renderProjectsIndexMain(): string {
  const list = SHOWCASE_PROJECTS.map(
    (p) =>
      `<article>
        <h2><a href="/projects/${esc(p.slug)}">${esc(p.name)} — ${esc(p.subtitle)}</a></h2>
        <p>${esc(p.classification)}</p>
        <p>${esc(p.shortDescription)}</p>
      </article>`
  ).join('');

  return `<main>
    <h1>Selected Software Projects &amp; Engineering Showcases.</h1>
    <p>Explore selected software project work and illustrative architecture prototypes across inventory management, automotive CRM, digital learning, marketplaces, freight, and digital product engineering.</p>
    ${list}
  </main>`;
}

function renderProjectDetailMain(slug: string): string {
  const project = SHOWCASE_PROJECTS.find((p) => p.slug === slug);
  if (!project) return renderNotFoundMain();

  const selectedWork = project.projectType === 'selected-work';

  const selectedSections = `
  ${project.problemStatement ? `<h2>Project Challenges</h2><p>${esc(project.problemStatement)}</p>` : ''}
  ${project.keyFeatures?.length ? `<h2>Key Features &amp; Capabilities</h2><ul>${project.keyFeatures.map((feature) => `<li>${esc(feature)}</li>`).join('')}</ul>` : ''}
  ${project.workflow?.length ? `<h2>How the Platform Works</h2><ol>${project.workflow.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>` : ''}
  ${project.technologyStack?.length ? `<h2>Technology Stack</h2>${project.technologyStack.map((group) => `<section><h3>${esc(group.category)}</h3><p>${group.items.map((item) => esc(item)).join(', ')}</p></section>`).join('')}` : ''}
  ${project.period || project.location || project.role || project.engagement ? `<h2>Project Information</h2><ul>
    ${project.period ? `<li>Period: ${esc(project.period)}</li>` : ''}
    ${project.location ? `<li>Location: ${esc(project.location)}</li>` : ''}
    ${project.role ? `<li>Role: ${esc(project.role)}</li>` : ''}
    ${project.engagement ? `<li>Engagement: ${esc(project.engagement)}</li>` : ''}
  </ul>` : ''}
  `;

  const prototypeSections = `
  ${project.architecturalGoals.length ? `<h2>Architectural Goals</h2><ul>${project.architecturalGoals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>` : ''}
  ${project.systemModules.length ? `<h2>Core System Modules</h2>${project.systemModules.map((m) => `<div><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p></div>`).join('')}` : ''}
  ${project.technicalDecisions.length ? `<h2>Technical Architecture Decisions</h2><ul>${project.technicalDecisions.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
  `;

  return `<main>
  <h1>${esc(project.name)} — ${esc(project.subtitle)}</h1>
  <p>${esc(project.classification)}</p>
  <p>${esc(project.overview)}</p>
  ${selectedWork ? selectedSections : prototypeSections}
</main>`;
}

// function renderProjectDetailMain(slug: string): string {
//   const project = SHOWCASE_PROJECTS.find((p) => p.slug === slug);
//   if (!project) return renderNotFoundMain();

//   return `<main>
//   <h1>${esc(project.name)} — ${esc(project.subtitle)}</h1>
//   <p>${esc(project.classification)}</p>
//   <p>${esc(project.overview)}</p>
//   <h2>Architectural Goals</h2>
//   <ul>${project.architecturalGoals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>
//   <h2>Core System Modules</h2>
//   ${project.systemModules.map((m) => `<div><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p></div>`).join('')}
//   <h2>Technical Architecture Decisions</h2>
//   <ul>${project.technicalDecisions.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
// </main>`;
// }

function renderTeamMain(): string {
  const list = ENGINEERING_DISCIPLINES.map(
    (d) => `<article><h2>${esc(d.title)}</h2><p>${esc(d.description)}</p></article>`
  ).join('');
  return `<main>
  <h1>Engineering Disciplines &amp; Cross-Functional Pods.</h1>
  <p>Structured software delivery led by senior architects, product designers, and full-stack engineering leads.</p>
  ${list}
</main>`;
}

function renderTestimonialsMain(): string {
  const list = ENGINEERING_COMMITMENTS.map(
    (c) => `<article><h2>${esc(c.title)}</h2><p>${esc(c.description)}</p></article>`
  ).join('');
  return `<main>
  <h1>Partner Standards &amp; Engineering Commitments.</h1>
  ${list}
</main>`;
}

function renderGenericRouteMain(seo: RouteSeoMeta): string {
  const headingMap: Record<string, string> = {
    '/contact': `Contact ${BRAND.name} Engineering`,
    '/start-a-project': `Start a Project With ${BRAND.name}`,
    '/privacy-policy': 'Privacy Policy & Data Governance',
    '/terms-and-conditions': 'Terms & Conditions of Website Use',
  };
  const heading = headingMap[seo.path] || seo.title;
  const extraContactHtml =
    seo.path === '/contact'
      ? `<p>Serving startup founders, SMBs, CTOs, CIOs, and product leaders across ${esc(BRAND.targetMarkets.join(', '))}. Explore <a href="/pricing">engagement models</a> or <a href="/services">all 11 engineering services</a>.</p>`
      : '';

  return `<main>
  <h1>${esc(heading)}</h1>
  <p>${esc(seo.description)}</p>
  ${extraContactHtml}
  <p><a href="/services">Explore Engineering Services</a> | <a href="/start-a-project">Start a Project</a> | <a href="/contact">Contact Us</a></p>
</main>`;
}

function renderAdminMain(): string {
  return `<main>
  <h1>Restricted Workspace</h1>
  <p>Authentication required.</p>
</main>`;
}

function renderNotFoundMain(): string {
  return `<main>
  <h1>Page Not Found</h1>
  <p>The requested page could not be found on ${esc(BRAND.name)}.</p>
  <p><a href="/">Return Home</a> | <a href="/services">Explore Services</a></p>
</main>`;
}

function renderTechnologyMain(): string {
  const domains = TECHNOLOGIES_BY_DOMAIN.map((domain) =>
    `<article><h2>${esc(domain.label)}</h2><p>${esc(domain.summary)}</p><p>${domain.items.map(esc).join(', ')}</p></article>`
  ).join('');
  return `<main><h1>Verified Engineering Technologies &amp; Platforms.</h1><p>Technology choices are selected per project from capabilities supported by the existing website and codebase.</p>${domains}<p><a href="/services/mobile-development">Mobile Development</a> | <a href="/services/computer-vision">Computer Vision</a> | <a href="/start-a-project">Start a Project</a></p></main>`;
}

function renderIndustriesMain(): string {
  const cards = INDUSTRIES.map((industry) =>
    `<article><h2>${industry.fullPage ? `<a href="/industries/${esc(industry.slug)}">${esc(industry.title)}</a>` : esc(industry.title)}</h2><p>${esc(industry.summary)}</p></article>`
  ).join('');
  return `<main><h1>Software Engineering Across Target Industries.</h1><p>These sectors represent intended application areas for existing engineering capabilities, not published claims of prior deployments.</p>${cards}<p><a href="/services">Explore Services</a> | <a href="/solutions">Explore Solutions</a></p></main>`;
}

function renderIndustryDetailMain(slug: string): string {
  const industry = INDUSTRIES.find((item) => item.slug === slug && item.fullPage);
  if (!industry) return renderNotFoundMain();
  const directAnswer = industry.directAnswer ? `<p><strong>Direct answer:</strong> ${esc(industry.directAnswer)}</p>` : '';
  const capabilities = industry.capabilities.map((item) => `<li>${esc(item)}</li>`).join('');
  const integrations = industry.integrations.map((item) => `<li>${esc(item)}</li>`).join('');
  const considerations = industry.considerations.map((item) => `<li>${esc(item)}</li>`).join('');
  const workflows = industry.workflows ? `<h2>Common Industry Workflows</h2><ul>${industry.workflows.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : '';
  const technologies = industry.technologies ? `<h2>Relevant Technologies</h2><ul>${industry.technologies.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : '';
  const useCases = industry.useCases ? `<h2>Industry Use Cases</h2><ul>${industry.useCases.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : '';
  const services = SERVICES.filter((item) => industry.serviceSlugs.includes(item.slug))
    .map((item) => `<li><a href="/services/${esc(item.slug)}">${esc(item.title)}</a></li>`).join('');
  const projects = SHOWCASE_PROJECTS.filter((item) => industry.projectSlugs?.includes(item.slug))
    .map((item) => `<li><a href="/projects/${esc(item.slug)}">${esc(item.name)} — ${esc(item.subtitle)}</a> (${esc(item.classification)})</li>`).join('');
  const projectSection = projects ? `<h2>Illustrative Architecture Prototype</h2><p>These examples are conceptual architecture showcases, not verified client engagements or completed deployments.</p><ul>${projects}</ul>` : '';
  const faqs = industry.faqs ? `<h2>Frequently Asked Questions</h2>${industry.faqs.map((faq) => `<article><h3>${esc(faq.question)}</h3><p>${esc(faq.answer)}</p></article>`).join('')}` : '';
  return `<main><h1>${esc(industry.h1Title || `${industry.title} Software & Systems`)}</h1>${directAnswer}<h2>The Operational Problem</h2><p>${esc(industry.problem)}</p><h2>Common System Capabilities</h2><ul>${capabilities}</ul>${workflows}<h2>Typical Integrations</h2><ul>${integrations}</ul>${technologies}${useCases}<h2>Architecture &amp; Security Considerations</h2><ul>${considerations}</ul><h2>Related Development Services</h2><ul>${services}</ul>${projectSection}${faqs}<p><a href="/start-a-project?industry=${esc(industry.slug)}">Discuss a ${esc(industry.title)} Initiative</a></p></main>`;
}

function renderSolutionsMain(): string {
  const cards = SOLUTIONS.map((solution) =>
    `<article><h2>${esc(solution.title)}</h2><p>${esc(solution.summary)}</p><p><strong>Business problem:</strong> ${esc(solution.problem)}</p><p><strong>Capabilities:</strong> ${solution.capabilities.map(esc).join(', ')}</p><p><strong>Typical integrations:</strong> ${solution.integrations.map(esc).join(', ')}</p><p><strong>Architecture and security:</strong> ${solution.considerations.map(esc).join(', ')}</p><p><strong>Relevant industries:</strong> ${solution.industries.map(esc).join(', ')}</p><p><a href="/start-a-project?solution=${encodeURIComponent(solution.title)}">Discuss this solution</a></p></article>`
  ).join('');
  return `<main><h1>Purpose-Built Business Software Solutions.</h1>${cards}</main>`;
}

export function renderRouteBodyHtml(seo: RouteSeoMeta): string {
  const p = seo.path;
  let mainHtml = '';

  if (p === '/') mainHtml = renderHomeMain();
  else if (p === '/about') mainHtml = renderAboutMain();
  else if (p === '/services') mainHtml = renderServicesIndexMain();
  else if (p.startsWith('/services/')) mainHtml = renderServiceDetailMain(p.slice('/services/'.length));
  else if (p === '/technology') mainHtml = renderTechnologyMain();
  else if (p === '/industries') mainHtml = renderIndustriesMain();
  else if (p.startsWith('/industries/')) mainHtml = renderIndustryDetailMain(p.slice('/industries/'.length));
  else if (p === '/solutions') mainHtml = renderSolutionsMain();
  else if (p === '/projects') mainHtml = renderProjectsIndexMain();
  else if (p.startsWith('/projects/')) mainHtml = renderProjectDetailMain(p.slice('/projects/'.length));
  else if (p === '/pricing') mainHtml = renderPricingMain();
  else if (p === '/faq') mainHtml = renderFaqMain();
  else if (p === '/insights') mainHtml = renderInsightsIndexMain();
  else if (p.startsWith('/insights/')) mainHtml = renderInsightDetailMain(p.slice('/insights/'.length));
  else if (p === '/team') mainHtml = renderTeamMain();
  else if (p === '/testimonials') mainHtml = renderTestimonialsMain();
  else if (p === '/admin') mainHtml = renderAdminMain();
  else if (p === '/404') mainHtml = renderNotFoundMain();
  else mainHtml = renderGenericRouteMain(seo);

  return `${renderHeaderHtml()}${mainHtml}${renderFooterHtml()}`;
}
