import { BRAND } from '../config/brand.ts';
import { STATIC_ROUTE_SEO, type RouteSeoMeta } from './seo.ts';
import { SERVICES } from './services.ts';
import { SHOWCASE_PROJECTS } from './projects.ts';
import { INSIGHTS } from './insights.ts';
import { TEAM_MEMBERS } from './team.ts';
import { FAQ_ITEMS, HOME_DIRECT_ANSWERS } from './faqPricing.ts';
import { INDUSTRIES } from './industries.ts';

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const collapsed = pathname.replace(/\/{2,}/g, '/');
  return collapsed.length > 1 ? collapsed.replace(/\/+$/, '') : '/';
}

export function resolveRouteSeo(pathname: string): RouteSeoMeta {
  const cleanPath = normalizePathname(pathname);

  if (STATIC_ROUTE_SEO[cleanPath]) {
    if (cleanPath === '/') {
      return {
        ...STATIC_ROUTE_SEO[cleanPath],
        faqItems: HOME_DIRECT_ANSWERS,
      };
    }
    return STATIC_ROUTE_SEO[cleanPath];
  }

  if (cleanPath.startsWith('/services/')) {
    const slug = cleanPath.slice('/services/'.length);
    const service = SERVICES.find((s) => s.slug === slug);
    if (service) {
      return {
        path: cleanPath,
        title: service.seoTitle,
        description: service.seoDescription,
        ogType: 'website',
        robotsDirective: 'index, follow',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.title, path: cleanPath },
        ],
        serviceMeta: {
          name: service.title,
          description: service.description,
          serviceType: service.category,
        },
        faqItems: service.faqs,
      };
    }

  }

  if (cleanPath.startsWith('/industries/')) {
    const slug = cleanPath.slice('/industries/'.length);
    const industry = INDUSTRIES.find((item) => item.slug === slug && item.fullPage);
    if (industry) {
      return {
        path: cleanPath,
        title: industry.seoTitle || `${industry.title} Software Development | ${BRAND.name}`,
        description: industry.seoDescription || industry.summary,
        ogType: 'website',
        robotsDirective: 'index, follow',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries' },
          { name: industry.title, path: cleanPath },
        ],
        faqItems: industry.faqs,
      };
    }
  }

  if (cleanPath.startsWith('/projects/')) {
    const slug = cleanPath.slice('/projects/'.length);
    const project = SHOWCASE_PROJECTS.find((p) => p.slug === slug);
    if (project) {
      return {
        path: cleanPath,
        title: project.seoTitle,
        description: project.seoDescription,
        ogType: 'website',
        robotsDirective: 'index, follow',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: project.name, path: cleanPath },
        ],
      };
    }
  }

  if (cleanPath.startsWith('/insights/')) {
    const slug = cleanPath.slice('/insights/'.length);
    const article = INSIGHTS.find((a) => a.slug === slug);
    if (article) {
      return {
        path: cleanPath,
        title: article.seoTitle,
        description: article.seoDescription,
        image: article.featuredImage,
        ogType: 'article',
        robotsDirective: 'index, follow',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: article.title, path: cleanPath },
        ],
        articleMeta: {
          headline: article.title,
          datePublished: article.isoDate,
          dateModified: article.updatedIsoDate > article.isoDate ? article.updatedIsoDate : undefined,
          section: article.category,
        },
        faqItems: article.faqs,
      };
    }
  }

  if (cleanPath.startsWith('/team/')) {
    const slug = cleanPath.slice('/team/'.length);
    const member = TEAM_MEMBERS.find((m) => m.slug === slug);
    if (member) {
      return {
        path: cleanPath,
        title: `${member.name} — ${member.role} | ${BRAND.name}`,
        description: member.bio,
        ogType: 'website',
        robotsDirective: 'index, follow',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Team', path: '/team' },
          { name: member.name, path: cleanPath },
        ],
      };
    }
    return STATIC_ROUTE_SEO['/404'];
  }

  return STATIC_ROUTE_SEO['/404'];
}

export function buildSeoSchemaGraph(seo: RouteSeoMeta, baseUrl: string): Record<string, unknown> {
  const cleanOrigin = baseUrl.replace(/\/+$/, '');
  const canonicalUrl = `${cleanOrigin}${seo.path === '/' ? '/' : seo.path}`;
  const ogImageUrl = `${cleanOrigin}${seo.image?.src || BRAND.socialImage.path}`;
  const imageWidth = seo.image?.width || BRAND.socialImage.width;
  const imageHeight = seo.image?.height || BRAND.socialImage.height;
  const logoUrl = `${cleanOrigin}${BRAND.logoPath}`;
  const orgId = `${cleanOrigin}/#organization`;
  const websiteId = `${cleanOrigin}/#website`;
  const webPageId = `${canonicalUrl}#webpage`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: BRAND.name,
      description: BRAND.companyOverview,
      url: `${cleanOrigin}/`,
      founder: { '@type': 'Person', name: BRAND.founderName },
      ...(BRAND.verifiedContact.email ? { email: BRAND.verifiedContact.email } : {}),
      sameAs: BRAND.socialProfiles,
      areaServed: BRAND.targetCountriesSchema.map((country) => ({
        '@type': 'Country',
        name: country,
      })),
      logo: {
        '@type': 'ImageObject',
        url: logoUrl,
        width: 512,
        height: 512,
      },
      knowsAbout: [
        'Web Application Development',
        'Custom Software Development',
        'Mobile Application Development',
        'AI & Machine Learning',
        'Computer Vision Systems',
        'Enterprise Software & ERP',
        'UI/UX Design',
        'Backend & API Engineering',
        'Data Engineering & Analytics',
        'Cloud & DevOps Engineering',
        'Blockchain Development',
        'React',
        'Next.js',
        'Node.js',
        'TypeScript',
        'Python',
        'PostgreSQL',
        'AWS',
        'React Native',
        'Flutter',
        'Docker',
        'CI/CD',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: BRAND.name,
      description: BRAND.tagline,
      url: `${cleanOrigin}/`,
      publisher: { '@id': orgId },
    },
  ];

  if (!seo.noindex) {
    const webPage: Record<string, unknown> = {
      '@type': 'WebPage',
      '@id': webPageId,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': orgId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImageUrl,
        width: imageWidth,
        height: imageHeight,
      },
    };

    if (seo.breadcrumbs && seo.breadcrumbs.length > 0) {
      webPage.breadcrumb = { '@id': breadcrumbId };
    }

    graph.push(webPage);
  }

  if (seo.breadcrumbs && seo.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: seo.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${cleanOrigin}${crumb.path}`,
      })),
    });
  }

  if (seo.serviceMeta) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: seo.serviceMeta.name,
      serviceType: seo.serviceMeta.serviceType,
      description: seo.serviceMeta.description,
      provider: { '@id': orgId },
      mainEntityOfPage: { '@id': webPageId },
    });
  }

  if (seo.articleMeta) {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      headline: seo.articleMeta.headline,
      datePublished: seo.articleMeta.datePublished,
      ...(seo.articleMeta.dateModified ? { dateModified: seo.articleMeta.dateModified } : {}),
      articleSection: seo.articleMeta.section,
      description: seo.description,
      image: {
        '@type': 'ImageObject',
        url: ogImageUrl,
        width: imageWidth,
        height: imageHeight,
      },
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      mainEntityOfPage: { '@id': webPageId },
    });
  }

  const faqSource =
    seo.faqItems && seo.faqItems.length > 0
      ? seo.faqItems
      : seo.path === '/faq'
        ? FAQ_ITEMS
        : null;

  if (faqSource && faqSource.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqSource.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
      mainEntityOfPage: { '@id': webPageId },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
