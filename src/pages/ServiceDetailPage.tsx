import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data/services';
import { INSIGHTS } from '../data/insights';
import { SHOWCASE_PROJECTS } from '../data/projects';
import {
  CUSTOM_SOFTWARE_VS_SAAS,
  WEB_VS_MOBILE_APPLICATION,
  type ComparisonTableData,
} from '../data/comparisons';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { ServiceIcon } from '../components/ServiceIcon';
import { SectionTitle } from '../components/SectionTitle';
import { ThemeButton } from '../components/ThemeButton';
import { ComparisonTable } from '../components/ComparisonTable';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { NotFoundPage } from './NotFoundPage';

const SERVICE_COMPARISON_MAP: Record<string, ComparisonTableData> = {
  'custom-software-vs-saas': CUSTOM_SOFTWARE_VS_SAAS,
  'web-vs-mobile-application': WEB_VS_MOBILE_APPLICATION,
};

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((item) => item.slug === slug);
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set(service ? service.faqs.map((_, idx) => idx) : [])
  );

  useEffect(() => {
    setOpenIndices(new Set(service ? service.faqs.map((_, idx) => idx) : []));
  }, [slug, service]);

  if (!service) {
    return <NotFoundPage />;
  }

  const toggleFaq = (idx: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const relatedServices = SERVICES.filter((item) => service.relatedSlugs.includes(item.slug));
  const relatedInsights = INSIGHTS.filter((item) =>
    service.relatedInsightSlugs.includes(item.slug)
  );
  const relatedProjects = SHOWCASE_PROJECTS.filter((item) =>
    service.relatedProjectSlugs.includes(item.slug)
  );
  const comparisonData = service.comparisonId
    ? SERVICE_COMPARISON_MAP[service.comparisonId]
    : undefined;
  const rfpTarget = `/start-a-project?service=${encodeURIComponent(service.slug)}`;

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/services/${service.slug}`}
      />

      <PageBanner
        eyebrow={service.category}
        title={service.h1Title}
        description={service.heroStatement}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      />

      {/* Overview, Answer-First Summary & Business Challenges */}
      <section className="bg-black text-white py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#88FF2A]">
                <ServiceIcon name={service.iconName} className="w-5 h-5" />
                <span>{service.title} Overview</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                Engineering Depth Tailored to Your Product Context
              </h2>

              <div className="bg-[#151414] border border-[#88FF2A]/35 rounded-[28px] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A] mb-2">
                  Direct Summary
                </p>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  {service.directAnswer}
                </p>
              </div>

              <p className="text-base text-white/70 leading-relaxed">{service.description}</p>
              <p className="text-base text-white/60 leading-relaxed">{service.approachOverview}</p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <ThemeButton label={`Scope ${service.shortTitle}`} to={rfpTarget} />
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-6 h-12 rounded-full border border-white/25 text-white text-sm font-semibold hover:border-[#88FF2A] hover:text-[#88FF2A] transition-colors whitespace-nowrap"
                >
                  <span>Compare Engagement Models</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-9">
              <h3 className="font-display text-xl font-semibold text-white mb-5">
                Business Challenges We Address
              </h3>
              <ul className="space-y-4">
                {service.challenges.map((challenge) => (
                  <li key={challenge} className="text-sm text-white/70 leading-relaxed flex gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#88FF2A] mt-2 shrink-0" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables, Technologies, Use Cases, Decision Fit & Implementation Considerations */}
      <section className="bg-[#0D0D0D] text-white py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-white mb-6">
                What We Deliver
              </h2>
              <div className="space-y-4">
                {service.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#88FF2A] mt-0.5 shrink-0" />
                    <p className="text-sm sm:text-base text-white/75 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-black border border-white/20 rounded-[36px] p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold mb-4">Core Technologies</h2>
              <p className="text-sm text-white/60 leading-relaxed mb-6">
                Selected per project based on runtime requirements, maintainability, and your
                internal engineering ecosystem.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {service.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="bg-[#151414] border border-white/15 rounded-2xl px-4 py-3 text-sm font-medium text-white/85"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-black border border-white/15 rounded-[36px] p-8 sm:p-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-6">
              Common {service.shortTitle} Use Cases
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.useCases.map((useCase, idx) => (
                <div
                  key={useCase}
                  className="bg-[#151414] border border-white/10 rounded-2xl p-5 flex items-start gap-3.5"
                >
                  <span className="font-mono text-xs font-semibold text-[#88FF2A] mt-1 shrink-0 tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-sm text-white/75 leading-relaxed">{useCase}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A] mb-2">
                Decision Readiness
              </p>
              <h2 className="font-display text-2xl font-semibold text-white mb-5">
                When a Business Should Consider This Solution
              </h2>
              <ul className="space-y-4">
                {service.whenToConsider.map((trigger) => (
                  <li key={trigger} className="flex items-start gap-3 text-sm text-white/75 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#88FF2A] mt-1 shrink-0" />
                    <span>{trigger}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-black border border-white/20 rounded-[36px] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A] mb-2">
                Engineering Discipline
              </p>
              <h2 className="font-display text-2xl font-semibold text-white mb-5">
                Important Implementation Considerations
              </h2>
              <ul className="space-y-4">
                {service.implementationConsiderations.map((note) => (
                  <li key={note} className="flex items-start gap-3 text-sm text-white/75 leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-[#88FF2A] mt-1 shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Buyer-Intent Comparison Table where directly relevant */}
      {comparisonData && <ComparisonTable data={comparisonData} surface="black" />}

      {/* Development Process */}
      <section className="bg-black text-white py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <SectionTitle
            eyebrow="Delivery Sequence"
            titlePrefix={`Our ${service.shortTitle}`}
            titleAccent="Process."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="bg-[#151414] border border-white/15 rounded-[30px] p-7"
              >
                <span className="font-mono text-sm font-semibold text-[#88FF2A] block mb-4">
                  {step.step}
                </span>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs (Visible by default for AEO & Accessibility) */}
      {service.faqs.length > 0 && (
        <section className="bg-[#0D0D0D] text-white py-16 lg:py-20 border-b border-white/15">
          <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
            <SectionTitle
              eyebrow="Technical Questions"
              titlePrefix={`${service.shortTitle}`}
              titleAccent="FAQ."
              className="mb-10"
            />

            <div className="space-y-4">
              {service.faqs.map((faq, idx) => {
                const isOpen = openIndices.has(idx);
                const triggerId = `service-faq-trigger-${idx}`;
                const panelId = `service-faq-panel-${idx}`;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-[28px] border transition-colors ${
                      isOpen
                        ? 'bg-[#151414] border-[#88FF2A]/50'
                        : 'bg-black border-white/15'
                    }`}
                  >
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="w-full flex items-start justify-between gap-4 text-left p-6 sm:p-7 cursor-pointer"
                      >
                        <span className="font-display text-lg font-semibold text-white">
                          {faq.question}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`w-5 h-5 shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#88FF2A]' : 'text-white/50'
                          }`}
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="px-6 sm:px-7 pb-6 sm:pb-7 text-sm sm:text-base text-white/70 leading-relaxed"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-white/65">
              <span>Have broader questions about timelines, security, or IP ownership?</span>
              <Link to="/faq" className="font-semibold text-[#88FF2A] hover:underline">
                View All Engineering FAQs
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Related Architecture Showcases & Engineering Insights */}
      {(relatedProjects.length > 0 || relatedInsights.length > 0) && (
        <section className="bg-black text-white py-16 lg:py-20 border-b border-white/15">
          <div className="max-w-[1350px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {relatedProjects.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-semibold text-white mb-6">
                  Related Architecture Prototypes
                </h2>
                <div className="space-y-4">
                  {relatedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      to={`/projects/${project.slug}`}
                      className="block bg-[#151414] border border-white/15 hover:border-[#88FF2A] rounded-[28px] p-6 transition-colors"
                    >
                      <span className="text-xs font-medium text-[#88FF2A] block mb-1">
                        {project.classification}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white mb-1">
                        {project.name} — {project.subtitle}
                      </h3>
                      <p className="text-sm text-white/60 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedInsights.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-semibold text-white mb-6">
                  Recommended Technical Guides
                </h2>
                <div className="space-y-4">
                  {relatedInsights.map((article) => (
                    <Link
                      key={article.slug}
                      to={`/insights/${article.slug}`}
                      className="block bg-[#151414] border border-white/15 hover:border-[#88FF2A] rounded-[28px] p-6 transition-colors"
                    >
                      <span className="text-xs font-medium text-[#88FF2A] block mb-1">
                        {article.category} · {article.readTime}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white mb-1">
                        {article.title}
                      </h3>
                      <p className="text-sm text-white/60 leading-relaxed">{article.excerpt}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="bg-[#0D0D0D] text-white py-16 lg:py-20">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl font-semibold text-white">Related Services</h2>
            <Link to="/services" className="text-sm font-semibold text-[#88FF2A] hover:underline">
              Explore All 11 Services
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="bg-[#151414] border border-white/15 hover:border-[#88FF2A] rounded-[30px] p-7 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs text-[#88FF2A] font-medium block mb-2">
                    {rel.category}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white mb-2">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed mb-5">{rel.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                  <span>View {rel.shortTitle}</span>
                  <ArrowRight className="w-4 h-4 text-[#88FF2A]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner
        headingPrefix={`Plan Your ${service.shortTitle}`}
        headingAccent="Initiative."
        description={`Discuss scope, architecture choices, and delivery milestones for ${service.title} with our engineering team.`}
        ctaLabel={`Start ${service.shortTitle} Brief`}
        ctaTo={rfpTarget}
      />
    </>
  );
}
