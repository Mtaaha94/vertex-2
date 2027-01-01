import { readFileSync, writeFileSync } from 'node:fs';

const draft = readFileSync('docs/seo/drafts/ARTICLE-02-DEDICATED-TEAM-VS-FREELANCE-DEVELOPER.md', 'utf8').replace(/\r\n/g, '\n');
const directAnswerBlock = draft.split('## Direct answer\n')[1]?.split('### Key takeaways\n')[0]?.trim();
const intro = directAnswerBlock?.split(/\n\s*\n/);
const takeawaysBlock = draft.split('### Key takeaways\n')[1]?.split('## What is a dedicated development team?')[0]?.trim();
const main = draft.split('## What is a dedicated development team?')[1]?.split('\n## Authoritative references')[0]?.trim();
if (!intro || intro.length !== 2 || !takeawaysBlock || !main) throw new Error('Article 02 draft structure changed');

const bodyMarkdown = '## What is a dedicated development team?\n\n' + main;
const articleTakeaways = takeawaysBlock.split('\n').filter((line) => line.startsWith('- ')).map((line) => line.slice(2));
const faqBlock = bodyMarkdown.split('## Frequently asked questions\n')[1]?.split('## Choose the model that matches the work')[0];
if (!faqBlock) throw new Error('FAQ section missing');
const faqs = [...faqBlock.matchAll(/^### (.+)\n\n([^\n]+)$/gm)].map((match) => ({ question: match[1], answer: match[2] }));
const headingId = (heading) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sections = [...bodyMarkdown.matchAll(/^## (.+)$/gm)].map((match) => ({
  id: headingId(match[1]),
  heading: match[1],
  paragraphs: [],
}));
if (articleTakeaways.length !== 5 || faqs.length !== 6 || sections.length < 10) throw new Error('Article 02 content structure is incomplete');

const content = { directAnswer: intro[0].replace(/\*\*/g, ''), directAnswerMarkdown: intro[0], leadParagraph: intro[1], articleTakeaways, bodyMarkdown, sections, faqs };
const output = [
  '// Generated from docs/seo/drafts/ARTICLE-02-DEDICATED-TEAM-VS-FREELANCE-DEVELOPER.md.',
  '// Run node scripts/generate-article02.mjs after approved editorial changes.',
  "import type { InsightArticle } from './insights.ts';",
  'export const ARTICLE_02_CONTENT = ' + JSON.stringify(content, null, 2) + " as Pick<InsightArticle, 'directAnswer' | 'directAnswerMarkdown' | 'leadParagraph' | 'articleTakeaways' | 'bodyMarkdown' | 'sections' | 'faqs'>;",
  '',
].join('\n');
writeFileSync('src/data/article02Content.ts', output);
