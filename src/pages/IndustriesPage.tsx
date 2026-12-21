import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '../data/industries';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

export function IndustriesPage() {
  const seo = STATIC_ROUTE_SEO['/industries'];
  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/industries" />
      <PageBanner eyebrow="Industries" title="Software Engineering for Sector-Specific Workflows." description="Explore business sectors where The Apps Vertex can apply existing mobile, web, enterprise, AI, and integration engineering capabilities." breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]} />
      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="bg-[#151414] border border-[#88FF2A]/35 rounded-[36px] p-8 sm:p-10 mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A] mb-3">Industry Software</p>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              Industry software development adapts proven engineering disciplines to sector workflows, integrations, privacy requirements, and operational constraints. The pages below explain relevant capabilities and identify existing services and illustrative architecture concepts. They do not represent published client engagements or industry certifications.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => (
            <article key={industry.slug} className="bg-[#151414] border border-white/15 rounded-[32px] p-7 sm:p-8 flex flex-col">
              <h2 className="font-display text-2xl font-semibold mb-3">{industry.title}</h2>
              <p className="text-sm text-white/65 leading-relaxed mb-6">{industry.summary}</p>
              {industry.fullPage ? (
                <Link to={`/industries/${industry.slug}`} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#88FF2A] hover:underline">
                  Explore industry <ArrowUpRight className="w-4 h-4" />
                </Link>
              ) : (
                <span className="mt-auto text-xs font-semibold uppercase tracking-wider text-white/40">Overview only</span>
              )}
            </article>
          ))}
          </div>
        </div>
      </section>
      <FinalCtaBanner headingPrefix="Building for an" headingAccent="Industry Challenge?" description="Discuss the operational problem, systems, integrations, and security requirements for your initiative." />
    </>
  );
}
