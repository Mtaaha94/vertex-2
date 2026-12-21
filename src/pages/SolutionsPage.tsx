import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SOLUTIONS } from '../data/solutions';
import { SERVICES } from '../data/services';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

export function SolutionsPage() {
  const seo = STATIC_ROUTE_SEO['/solutions'];
  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/solutions" />
      <PageBanner eyebrow="Business Solutions" title="Purpose-Built Systems for Complex Operations." description="Explore software solution categories organized around business problems, system capabilities, integrations, and engineering considerations." breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Solutions' }]} />
      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8 space-y-7">
          {SOLUTIONS.map((solution, index) => {
            const relatedServices = SERVICES.filter((service) => solution.serviceSlugs.includes(service.slug));
            return (
              <article key={solution.title} className="bg-[#151414] border border-white/15 rounded-[36px] p-7 sm:p-9">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-4">
                    <span className="font-mono text-xs text-[#88FF2A] tabular-nums">0{index + 1}</span>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-3 mb-4">{solution.title}</h2>
                    <p className="text-sm text-white/65 leading-relaxed mb-5">{solution.summary}</p>
                    <p className="text-sm text-white/75 leading-relaxed"><strong className="text-white">Problem:</strong> {solution.problem}</p>
                  </div>
                  <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-sm font-semibold text-[#88FF2A] mb-3">Common capabilities</h3>
                      <ul className="space-y-2">{solution.capabilities.map((item) => <li key={item} className="flex gap-2 text-sm text-white/65"><CheckCircle2 className="w-4 h-4 text-[#88FF2A] mt-0.5 shrink-0" />{item}</li>)}</ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#88FF2A] mb-3">Typical integrations</h3>
                      <div className="flex flex-wrap gap-2">{solution.integrations.map((item) => <span key={item} className="px-3 py-1.5 rounded-full border border-white/15 text-xs text-white/65">{item}</span>)}</div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#88FF2A] mb-3">Architecture & security</h3>
                      <ul className="space-y-2">{solution.considerations.map((item) => <li key={item} className="flex gap-2 text-sm text-white/65"><ShieldCheck className="w-4 h-4 text-[#88FF2A] mt-0.5 shrink-0" />{item}</li>)}</ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#88FF2A] mb-3">Related services</h3>
                      <div className="space-y-2">{relatedServices.map((service) => <Link key={service.slug} to={`/services/${service.slug}`} className="block text-sm text-white/70 hover:text-[#88FF2A]">{service.title} <ArrowUpRight className="inline w-3 h-3" /></Link>)}</div>
                      <p className="mt-4 text-xs text-white/45">Relevant industries: {solution.industries.join(', ')}</p>
                    </div>
                  </div>
                </div>
                <Link to={`/start-a-project?solution=${encodeURIComponent(solution.title)}`} className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#88FF2A]/50 text-sm font-semibold text-[#88FF2A] hover:bg-[#88FF2A] hover:text-black transition-colors">
                  Discuss this solution <ArrowUpRight className="w-4 h-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
      <FinalCtaBanner headingPrefix="Map Your" headingAccent="Business System." description="Start with the operating challenge, current systems, stakeholders, and security requirements." />
    </>
  );
}
