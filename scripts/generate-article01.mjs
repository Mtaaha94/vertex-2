import { readFileSync, writeFileSync } from 'node:fs';

const draft = readFileSync('docs/seo/drafts/ARTICLE-01-CANONICAL-DRAFT.md', 'utf8').replace(/\r\n/g, '\n');
const directAnswerBlock = draft.split('## Direct answer\n')[1]?.split('### Key takeaways\n')[0]?.trim();
const intro = directAnswerBlock?.split(/\n\s*\n/);
const takeawaysBlock = draft.split('### Key takeaways\n')[1]?.split('## What is a dedicated development team?')[0]?.trim();
const main = draft.split('## What is a dedicated development team?')[1]?.split('\n---\n')[0]?.trim();
if (!intro || intro.length !== 2 || !takeawaysBlock || !main) throw new Error('Canonical draft structure changed');

const bodyMarkdown = `## What is a dedicated development team?\n\n${main}`;
const articleTakeaways = takeawaysBlock.split('\n').filter((line) => line.startsWith('- ')).map((line) => line.slice(2));
const faqsBlock = bodyMarkdown.split('## Frequently asked questions\n')[1]?.split('## Choose the model around the work')[0];
if (!faqsBlock) throw new Error('FAQ section missing');
const faqs = [...faqsBlock.matchAll(/^### (.+)\n\n([^\n]+)$/gm)].map((match) => ({ question: match[1], answer: match[2] }));

const tableBlock = bodyMarkdown.split('## Dedicated team vs fixed scope: detailed comparison\n')[1]?.split('\n\nThese are common patterns')[0]?.trim();
if (!tableBlock) throw new Error('Comparison table missing');
const tableLines = tableBlock.split('\n');
const cells = (line) => line.slice(1, -1).split('|').map((cell) => cell.trim());
const columns = cells(tableLines[0]);
const rows = tableLines.slice(2).map(cells);
if (rows.length !== 10 || faqs.length !== 5 || columns.length !== 3 || rows.some((row) => row.length !== 3)) {
  throw new Error('Expected ten three-column comparison rows and five FAQs');
}

const headingId = (heading) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sections = [...bodyMarkdown.matchAll(/^## (.+)$/gm)].map((match) => ({
  id: headingId(match[1]),
  heading: match[1],
  paragraphs: [],
  ...(match[1] === 'Dedicated team vs fixed scope: detailed comparison'
    ? { comparisonTable: { caption: match[1], columns, rows } }
    : {}),
}));
const content = {
  directAnswer: intro[0].replace(/\*\*/g, ''),
  directAnswerMarkdown: intro[0],
  leadParagraph: intro[1],
  articleTakeaways,
  bodyMarkdown,
  sections,
  faqs,
};
writeFileSync('src/data/article01Content.ts', `// Generated from docs/seo/drafts/ARTICLE-01-CANONICAL-DRAFT.md.\n// Run node scripts/generate-article01.mjs after approved editorial changes.\nimport type { InsightArticle } from './insights.ts';\nexport const ARTICLE_01_CONTENT = ${JSON.stringify(content, null, 2)} as Pick<InsightArticle, 'directAnswer' | 'directAnswerMarkdown' | 'leadParagraph' | 'articleTakeaways' | 'bodyMarkdown' | 'sections' | 'faqs'>;\n`);
