export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  discipline: string;
  bio: string;
  focusAreas: string[];
  imageUrl?: string;
}

/**
 * Approved public team profiles.
 * Keep empty until verified individual profiles and photography are approved for publication.
 */
export const TEAM_MEMBERS: TeamMember[] = [];

export const ENGINEERING_DISCIPLINES = [
  {
    code: '01',
    title: 'Solution Architecture',
    description:
      'Principal architects responsible for system boundaries, cloud topology, database modeling, and security posture across every engagement.',
  },
  {
    code: '02',
    title: 'Product & UI/UX Design',
    description:
      'Product designers translating complex domain workflows into structured information architecture and accessible component systems.',
  },
  {
    code: '03',
    title: 'Full-Stack & Mobile Engineering',
    description:
      'Senior frontend, backend, and mobile engineers writing strongly typed, maintainable code backed by automated test coverage.',
  },
  {
    code: '04',
    title: 'Data, AI & DevOps',
    description:
      'Specialists building reliable CI/CD automation, cloud infrastructure, analytical warehouses, and grounded AI workflows.',
  },
];

export interface VerifiedTestimonial {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  organization: string;
}

/**
 * Verified partner testimonials only. Keep empty until approved client quotes are available.
 */
export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [];

export const ENGINEERING_COMMITMENTS = [
  {
    code: '01',
    title: 'Quality Through Discipline',
    description:
      'Code reviews, automated testing, and explicit architectural specifications are standard practice—never optional extras deferred for later.',
  },
  {
    code: '02',
    title: 'Transparent Collaboration',
    description:
      'Direct access to engineering progress, documented decisions, honest risk surfacing, and predictable sprint cadence from kickoff to launch.',
  },
  {
    code: '03',
    title: 'Built for Maintainability',
    description:
      'Clean repository structure, clear dependency choices, and thorough technical handoff documentation so your internal teams can own the platform confidently.',
  },
  {
    code: '04',
    title: 'Security & Reliability Mindset',
    description:
      'Least-privilege access, validated input boundaries, and resilient infrastructure practices embedded throughout the software lifecycle.',
  },
];
