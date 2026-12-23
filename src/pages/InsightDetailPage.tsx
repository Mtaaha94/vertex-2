import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { INSIGHTS } from '../data/insights';
import { SERVICES } from '../data/services';
import {
  FRONTEND_FRAMEWORKS_COMPARISON,
  MONOLITH_VS_MICROSERVICES,
  type ComparisonTableData,
} from '../data/comparisons';
import { getInsightMedia } from '../data/media';
import { renderInsightInline, renderInsightMarkdown } from '../data/insightMarkdown';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { MediaFrame } from '../components/MediaFrame';
import { ComparisonTable } from '../components/ComparisonTable';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { trackAnalyticsEvent } from '../data/analytics';
import { NotFoundPage } from './NotFoundPage';

const INSIGHT_COMPARISON_MAP: Record<string, ComparisonTableData> = {
  'monolith-vs-microservices': MONOLITH_VS_MICROSERVICES,
  'react-angular-nextjs-comparison': FRONTEND_FRAMEWORKS_COMPARISON,
};

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = INSIGHTS.find((a) => a.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = INSIGHTS.filter((item) => article.relatedSlugs.includes(item.slug));
  const relatedServices = SERVICES.filter((s) => article.relatedServiceSlugs.includes(s.slug));
  const comparisonData = article.comparisonId
    ? INSIGHT_COMPARISON_MAP[article.comparisonId]
    : undefined;

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        path={`/insights/${article.slug}`}
        ogType="article"
      />

      <PageBanner
        eyebrow={`${article.category} · ${article.publishedLabel} · ${article.readTime}`}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Insights', to: '/insights' },
          { label: article.title },
        ]}
      />

      <article className="bg-black text-white py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="mb-12 rounded-[40px] overflow-hidden border border-white/15">
            <MediaFrame
              src={article.featuredImage || getInsightMedia(article.slug)}
              alt={article.featuredImage?.alt || `Editorial architectural illustration for ${article.title}`}
              loading="eager"
              priority
              className={article.featuredImage ? 'aspect-[16/9]' : 'aspect-[16/7]'}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-[#151414] border border-white/15 rounded-[32px] p-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#88FF2A] mb-4">
                  Table of Contents
                </p>
                <nav aria-label="Article sections">
                  <ul className="space-y-3 text-sm">
                    {article.sections.map((section, idx) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-white/75 hover:text-[#88FF2A] font-medium transition-colors block"
                        >
                          0{idx + 1}. {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {relatedServices.length > 0 && (
                <div className="pt-5 border-t border-white/15">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55 mb-3">
                    Related Services
                  </p>
                  <ul className="space-y-2.5 text-sm">
                    {relatedServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          to={`/services/${service.slug}`}
                          className="text-white/80 hover:text-[#88FF2A] transition-colors inline-flex items-center gap-1.5"
                        >
                          <ArrowRight className="w-3.5 h-3.5 text-[#88FF2A] shrink-0" />
                          <span>{service.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-5 border-t border-white/15 text-xs text-white/50 space-y-1">
                <p className="text-white/75 font-medium">{article.attribution}</p>
                <p>
                  Published: <time dateTime={article.isoDate}>{article.isoDate}</time>
                  {article.updatedIsoDate > article.isoDate && (
                    <> · Updated: <time dateTime={article.updatedIsoDate}>{article.updatedIsoDate}</time></>
                  )}
                </p>
              </div>
            </aside>

            {/* Article Prose */}
            <div className="lg:col-span-8 space-y-10 max-w-3xl">
              {/* Answer-First Direct Summary & Article Takeaways */}
              <div className="bg-[#151414] border border-[#88FF2A]/35 rounded-[28px] p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A] mb-2">
                    Direct Engineering Answer
                  </p>
                  {article.directAnswerMarkdown ? (
                    <p className="text-base sm:text-[17px] text-white/90 leading-relaxed" dangerouslySetInnerHTML={{ __html: renderInsightInline(article.directAnswerMarkdown) }} />
                  ) : (
                    <p className="text-base sm:text-[17px] text-white/90 leading-relaxed">{article.directAnswer}</p>
                  )}
                  {article.leadParagraph && (
                    <p className="mt-4 text-base sm:text-[17px] text-white/80 leading-relaxed" dangerouslySetInnerHTML={{ __html: renderInsightInline(article.leadParagraph) }} />
                  )}
                </div>

                {article.articleTakeaways.length > 0 && (
                  <div className="pt-4 border-t border-white/15">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70 mb-3">
                      Key Article Takeaways
                    </p>
                    <ul className="space-y-2.5 text-sm text-white/75">
                      {article.articleTakeaways.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#88FF2A] mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {article.bodyMarkdown ? (
                <div className="insight-markdown" dangerouslySetInnerHTML={{ __html: renderInsightMarkdown(article.bodyMarkdown, article.bodyTableCaption, article.bodyTableCaptions) }} />
              ) : article.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base sm:text-[17px] text-white/70 leading-[1.78]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.comparisonTable && (
                    <div className="overflow-x-auto rounded-[28px] border border-white/15 bg-[#151414]" tabIndex={0} role="region" aria-label={section.comparisonTable.caption}>
                      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                        <caption className="sr-only">{section.comparisonTable.caption}</caption>
                        <thead className="bg-black/60">
                          <tr>
                            {section.comparisonTable.columns.map((column) => (
                              <th key={column} scope="col" className="border-b border-white/15 px-5 py-4 font-semibold text-[#88FF2A]">{column}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {section.comparisonTable.rows.map(([factor, dedicated, fixed]) => (
                            <tr key={factor} className="align-top">
                              <th scope="row" className="px-5 py-4 font-semibold text-white">{factor}</th>
                              <td className="px-5 py-4 text-white/75 leading-relaxed">{dedicated}</td>
                              <td className="px-5 py-4 text-white/75 leading-relaxed">{fixed}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.keyTakeaways && section.keyTakeaways.length > 0 && (
                    <div className="mt-4 bg-[#151414] border border-white/15 rounded-2xl p-6">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A] mb-3">
                        Section Takeaways
                      </h3>
                      <ul className="space-y-2 text-sm text-white/75">
                        {section.keyTakeaways.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#88FF2A] mt-2 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              ))}

              {article.illustrativeExample && (
                <section className="bg-[#0D0D0D] border border-white/20 rounded-[28px] p-6 sm:p-8 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A]">
                    {article.illustrativeExample.label}
                  </p>
                  <p className="text-sm text-white/75 leading-relaxed">
                    <strong className="text-white">Scenario: </strong>
                    {article.illustrativeExample.scenario}
                  </p>
                  <p className="text-sm text-white/75 leading-relaxed">
                    <strong className="text-white">Architectural Pattern: </strong>
                    {article.illustrativeExample.architecturalPattern}
                  </p>
                </section>
              )}

              {!article.bodyMarkdown && article.faqs.length > 0 && (
                <section className="pt-8 border-t border-white/15 space-y-5">
                  <h2 className="font-display text-2xl font-semibold text-white">
                    Frequently Asked Technical Questions
                  </h2>
                  <div className="space-y-4">
                    {article.faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="bg-[#151414] border border-white/15 rounded-[24px] p-6"
                      >
                        <h3 className="font-display text-lg font-semibold text-white mb-2">
                          {faq.question}
                        </h3>
                        <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {article.references.length > 0 && (
                <section className="pt-8 border-t border-white/15">
                  <h2 className="font-display text-xl font-semibold text-white mb-4">
                    Authoritative Technical References
                  </h2>
                  <ul className="space-y-2.5 text-sm">
                    {article.references.map((ref) => (
                      <li key={ref.url}>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[#88FF2A] hover:underline"
                        >
                          <span>{ref.label}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#88FF2A] hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to All Insights</span>
                </Link>

                <div className="flex flex-wrap items-center gap-6">
                  <Link
                    to="/pricing"
                    className="text-sm font-semibold text-white/80 hover:text-[#88FF2A] transition-colors"
                  >
                    Compare Engagement Models
                  </Link>
                  <Link
                    to={
                      article.relatedServiceSlugs[0]
                        ? `/start-a-project?service=${encodeURIComponent(article.relatedServiceSlugs[0])}`
                        : '/start-a-project'
                    }
                    onClick={() => trackAnalyticsEvent('cta_click', { cta_label: 'Discuss Architecture With Us', destination: '/start-a-project' })}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#88FF2A]"
                  >
                    <span>Discuss Architecture With Us</span>
                    <ArrowRight className="w-4 h-4 text-[#88FF2A]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {comparisonData && <ComparisonTable data={comparisonData} surface="obsidian" />}

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="bg-black text-white py-16 lg:py-20 border-b border-white/15">
          <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
            <h2 className="font-display text-2xl font-semibold text-white mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/insights/${item.slug}`}
                  className="bg-[#151414] border border-white/15 hover:border-[#88FF2A] rounded-[32px] p-7 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs text-[#88FF2A] font-medium mb-2">
                      {item.category} · {item.publishedLabel} · {item.readTime}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed mb-5">{item.excerpt}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 text-[#88FF2A]" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCtaBanner />
    </>
  );
}
