import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import {
  COST_DRIVERS,
  ENGAGEMENT_MODELS,
  ESTIMATION_DIRECT_ANSWER,
  TIMELINE_FACTORS,
} from '../data/faqPricing';
import { FIXED_SCOPE_VS_DEDICATED_TEAM } from '../data/comparisons';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { SectionTitle } from '../components/SectionTitle';
import { ThemeButton } from '../components/ThemeButton';
import { ComparisonTable } from '../components/ComparisonTable';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

export function PricingPage() {
  const seo = STATIC_ROUTE_SEO['/pricing'];

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/pricing" />

      <PageBanner
        eyebrow="Engagement Models"
        title="Transparent Software Engagement Structures."
        description={`Rather than arbitrary packaged tiers, ${BRAND.name} structures each engagement around technical scope, velocity needs, and internal team collaboration.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Engagement Models' }]}
      />

      {/* Estimation Direct Answer & Engagement Models */}
      <section className="bg-black text-white py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="bg-[#151414] border border-[#88FF2A]/35 rounded-[32px] p-7 sm:p-9 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A] mb-2">
              How Project Cost &amp; Timelines Are Determined
            </p>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              {ESTIMATION_DIRECT_ANSWER}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {ENGAGEMENT_MODELS.map((model, idx) => {
              const highlighted = idx === 1 || idx === 2;
              return (
                <article
                  key={model.id}
                  className={`rounded-[36px] p-8 sm:p-10 flex flex-col justify-between border ${
                    highlighted
                      ? 'bg-[#151414] border-[#88FF2A]/40'
                      : 'bg-[#0D0D0D] border-white/15'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs font-semibold text-[#88FF2A] tabular-nums">
                        {model.code}
                      </span>
                      <span className="text-xs font-medium text-white/45">Engagement Model</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-2">
                      {model.title}
                    </h2>
                    <p className="text-xs font-medium text-[#88FF2A] mb-4">
                      Best for: {model.bestFor}
                    </p>
                    <p className="text-sm sm:text-base text-white/65 leading-relaxed mb-7">
                      {model.description}
                    </p>

                    <div className="pt-6 border-t border-white/15 space-y-3 mb-8">
                      {model.includes.map((point) => (
                        <div key={point} className="flex items-start gap-2.5 text-sm text-white/75">
                          <CheckCircle2 className="w-4 h-4 text-[#88FF2A] mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <ThemeButton
                      label={model.ctaLabel}
                      to={`/start-a-project?model=${encodeURIComponent(model.title)}`}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fixed-Scope vs Dedicated Teams Comparison */}
      <ComparisonTable data={FIXED_SCOPE_VS_DEDICATED_TEAM} surface="obsidian" />

      {/* 9 Scope & Cost Factors */}
      <section className="bg-black text-white py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Cost Transparency"
              titlePrefix="What Influences Software"
              titleAccent="Project Cost."
            />
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#88FF2A] hover:underline"
            >
              <span>Read Workflow &amp; Estimation FAQ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COST_DRIVERS.map((driver) => (
              <div
                key={driver.code}
                className="bg-[#151414] border border-white/15 rounded-[30px] p-7"
              >
                <span className="font-mono text-xs font-semibold text-[#88FF2A] block mb-3">
                  {driver.code}
                </span>
                <h3 className="font-display text-lg font-semibold text-white mb-2.5">
                  {driver.title}
                </h3>
                <p className="text-sm text-white/65 leading-relaxed">{driver.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Delivery Timeline Factors */}
      <section className="bg-[#0D0D0D] text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Timeline Transparency"
              titlePrefix="What Influences Delivery"
              titleAccent="Timelines."
            />
            <ThemeButton label="Submit Project Requirements" to="/start-a-project" variant="outline" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TIMELINE_FACTORS.map((factor) => (
              <div
                key={factor.code}
                className="bg-black border border-white/15 rounded-[30px] p-7"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-semibold text-[#88FF2A]">
                    {factor.code}
                  </span>
                  <Clock className="w-4 h-4 text-[#88FF2A]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2.5">
                  {factor.title}
                </h3>
                <p className="text-sm text-white/65 leading-relaxed">{factor.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm text-white/65">
            <span>
              Actual project estimates and milestone schedules depend on documented scope and
              discovery validation.
            </span>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/services" className="font-semibold text-[#88FF2A] hover:underline">
                Explore All Services
              </Link>
              <Link to="/contact" className="font-semibold text-white hover:text-[#88FF2A]">
                Contact Engineering
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        headingPrefix="Need Help Selecting the"
        headingAccent="Right Engagement Model?"
        description="Share your product stage, technical constraints, and target milestones for a tailored engineering consultation."
        ctaLabel="Schedule Consultation"
      />
    </>
  );
}
