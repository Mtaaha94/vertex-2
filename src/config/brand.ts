/**
 * Centralized brand configuration.
 * All visible branding, metadata, structured data, and CRM labels read from this file
 * so company identity propagates globally from a single source of truth.
 */
export const BRAND = {
  name: 'The Apps Vertex',
  canonicalOrigin: 'https://theappsvertex.com',
  wordmark: 'The Apps Vertex',
  founderName: 'Muhammad Taaha',
  socialProfiles: [
    'https://www.facebook.com/theappsvertex',
    'https://www.instagram.com/theappsvertex/',
    'https://www.linkedin.com/company/theappsvertex/',
  ],
  rfpPrefix: 'TAV',
  tagline: 'Global Software Engineering & Digital Product Development Partner.',
  heroEyebrow: 'Global Software Engineering Partner',
  heroHeadline: 'Engineering Scalable Digital Products for Global Businesses.',
  heroDescription:
    'We design, build and scale custom digital products, enterprise applications and intelligent software solutions that help businesses move forward.',
  companyOverview:
    'The Apps Vertex is an international software engineering and digital product development partner building custom software, web and mobile applications, enterprise ERP platforms, backend APIs, data engineering, cloud DevOps, UI/UX design, and applied AI systems for startups, SMBs, and enterprises globally.',
  copyrightYear: 2026,
  targetMarkets: [
    'USA',
    'UK',
    'UAE',
    'Saudi Arabia',
    'Qatar',
    'Bahrain',
    'Oman',
    'Global',
  ],
  targetCountriesSchema: [
    'United States',
    'United Kingdom',
    'United Arab Emirates',
    'Saudi Arabia',
    'Qatar',
    'Bahrain',
    'Oman',
  ],
  logoPath: '/brand-logo.png',
  socialImage: {
    path: '/og-the-apps-vertex.jpg',
    width: 1200,
    height: 630,
    alt: 'The Apps Vertex — Global Software Engineering & Digital Product Partner',
  },
  /**
   * Verified contact details only. Keep null unless verified operational addresses/numbers exist.
   */
  verifiedContact: {
    email: 'info@theappsvertex.com' as string | null,
    phone: null as string | null,
    address: null as string | null,
  },
} as const;
