import { BRAND } from '../config/brand.ts';
import { TEAM_MEMBERS, VERIFIED_TESTIMONIALS } from './team.ts';

export type RobotsDirective = 'index, follow' | 'noindex, follow' | 'noindex, nofollow';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  image?: { src: string; alt: string; width: number; height: number };
  ogType?: 'website' | 'article';
  noindex?: boolean;
  robotsDirective?: RobotsDirective;
  breadcrumbs?: Array<{ name: string; path: string }>;
  articleMeta?: {
    headline: string;
    datePublished: string;
    dateModified?: string;
    section: string;
  };
  serviceMeta?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqItems?: Array<{ question: string; answer: string }>;
}

const isTeamEmpty = TEAM_MEMBERS.length === 0;
const isTestimonialsEmpty = VERIFIED_TESTIMONIALS.length === 0;

export const STATIC_ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: `${BRAND.name} | Custom Software, Web & AI Development`,
    description:
      'The Apps Vertex is a global software engineering partner building custom software, web and mobile apps, AI/ML solutions, enterprise platforms, and scalable digital products.',
    ogType: 'website',
    robotsDirective: 'index, follow',
  },
  '/about': {
    path: '/about',
    title: `About ${BRAND.name} | Company, Founder & Engineering`,
    description: `Meet ${BRAND.name}, a global software engineering and digital product development partner founded by Muhammad Taaha, serving businesses across the USA, UK, UAE, Saudi Arabia, Qatar, Bahrain, Oman, and worldwide.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },
  '/services': {
    path: '/services',
    title: `Software Development Services | ${BRAND.name}`,
    description: `Explore web apps, custom software, mobile apps, AI/ML, ERP, UI/UX, backend APIs, data engineering, cloud DevOps, blockchain, and computer vision from ${BRAND.name}.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
  },
  '/technology': {
    path: '/technology',
    title: `Technology Stack & Engineering Platforms | ${BRAND.name}`,
    description: `Explore verified technologies at ${BRAND.name}, including React Native, Flutter, Android, iOS, React, Next.js, Node.js, Python, FastAPI, AWS, Docker, and CI/CD.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Technology', path: '/technology' },
    ],
  },
  '/industries': {
    path: '/industries',
    title: `Industry Software Development Services | ${BRAND.name}`,
    description: `Explore software development capabilities for Healthcare, FinTech, Logistics, Manufacturing, Retail, and Education, plus an overview of additional target sectors.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
    ],
  },
  '/solutions': {
    path: '/solutions',
    title: `Business Software Solutions & Systems | ${BRAND.name}`,
    description: `Explore business process automation, ERP, portals, CRM, inventory, fleet, AI, analytics, SaaS, and integration solutions from ${BRAND.name}.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
    ],
  },
  '/projects': {
    path: '/projects',
    title: `Selected Software Projects & Engineering Showcases | ${BRAND.name}`,
    description: `Explore selected software project work and illustrative architecture prototypes across inventory management, automotive CRM, digital learning, marketplaces, freight, and digital product engineering.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
    ],
  },
  '/team': {
    path: '/team',
    title: `Engineering Team & Architecture Pods | ${BRAND.name}`,
    description: `Discover the cross-functional engineering disciplines, architectural pods, and quality standards guiding software delivery at ${BRAND.name}.`,
    noindex: isTeamEmpty,
    robotsDirective: isTeamEmpty ? 'noindex, follow' : 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Team', path: '/team' },
    ],
  },
  '/testimonials': {
    path: '/testimonials',
    title: `Engineering Standards & Commitments | ${BRAND.name}`,
    description: `Read ${BRAND.name} commitments to clean software architecture, transparent sprint delivery, application security, and long-term maintainability.`,
    noindex: isTestimonialsEmpty,
    robotsDirective: isTestimonialsEmpty ? 'noindex, follow' : 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Partner Standards', path: '/testimonials' },
    ],
  },
  '/pricing': {
    path: '/pricing',
    title: `Software Engagement Models & Scoping | ${BRAND.name}`,
    description: `Compare flexible software engagement models at ${BRAND.name}: discovery workshops, fixed-scope builds, dedicated teams, and ongoing support.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Engagement Models', path: '/pricing' },
    ],
  },
  '/faq': {
    path: '/faq',
    title: `Software Development FAQ & Workflow | ${BRAND.name}`,
    description: `Answers to common questions about ${BRAND.name} workflows, timelines, tech stack selection, security practices, IP ownership, and support.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
  },
  '/insights': {
    path: '/insights',
    title: `Software Engineering Insights & Guides | ${BRAND.name}`,
    description: `Technical articles and architecture guides from ${BRAND.name} covering scalable web apps, Node.js APIs, applied AI, and data engineering.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Insights', path: '/insights' },
    ],
  },
  '/contact': {
    path: '/contact',
    title: `Contact ${BRAND.name} | Software Development & Project Inquiries`,
    description: `Contact The Apps Vertex at info@theappsvertex.com to discuss custom software, web and mobile apps, AI/ML, enterprise systems, and digital product development.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  '/thank-you/contact': {
    path: '/thank-you/contact',
    title: `Contact Submitted | ${BRAND.name}`,
    description: 'Contact form confirmation and meeting booking.',
    noindex: true,
    robotsDirective: 'noindex, nofollow',
  },
  '/thank-you/rfp': {
    path: '/thank-you/rfp',
    title: `Project Brief Submitted | ${BRAND.name}`,
    description: 'Project brief confirmation and optional discovery call booking.',
    noindex: true,
    robotsDirective: 'noindex, nofollow',
  },
  '/start-a-project': {
    path: '/start-a-project',
    title: `Start a Project | Request Proposal | ${BRAND.name}`,
    description: `Submit your software scope, target capabilities, engagement model, and delivery timeline through ${BRAND.name} structured project intake flow.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Start a Project', path: '/start-a-project' },
    ],
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: `Privacy Policy & Data Governance | ${BRAND.name}`,
    description: `Privacy policy explaining how ${BRAND.name} collects, processes, protects, and retains contact and project inquiry data submitted on our site.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: `Terms & Conditions of Website Use | ${BRAND.name}`,
    description: `Terms and conditions governing informational access to ${BRAND.name} website, architecture prototypes, technical content, and inquiry forms.`,
    robotsDirective: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    ],
  },
  '/admin': {
    path: '/admin',
    title: `Lead & RFP CRM Workspace | ${BRAND.name}`,
    description: `Internal lead and RFP workspace for ${BRAND.name}.`,
    noindex: true,
    robotsDirective: 'noindex, nofollow',
  },
  '/404': {
    path: '/404',
    title: `Page Not Found | ${BRAND.name}`,
    description: `The requested page could not be found on ${BRAND.name}.`,
    noindex: true,
    robotsDirective: 'noindex, nofollow',
  },
};
