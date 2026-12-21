import type { InsightArticle } from '../insights.ts';

// Historical Phase 12.3 draft media record. Production article metadata now
// lives in the single canonical INSIGHTS entry; do not import this module there.
export const ARTICLE_01_DRAFT_MEDIA = {
  slug: 'dedicated-development-team-vs-fixed-scope-agency',
  featuredImage: {
    src: '/images/insights/dedicated-development-team-vs-fixed-scope-agency.webp',
    width: 1672,
    height: 941,
    alt: 'Four people discuss code at laptops on the left; two people review documents beside a laptop on the right, separated by a green diagonal line.',
  },
} satisfies Pick<InsightArticle, 'slug' | 'featuredImage'>;
