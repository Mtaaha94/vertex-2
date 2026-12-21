import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SERVICES } from '../data/services';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { ServiceIcon } from '../components/ServiceIcon';
import { ThemeButton } from '../components/ThemeButton';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

export function ServicesPage() {
  const seo = STATIC_ROUTE_SEO['/services'];
  const categories = ['All', ...Array.from(new Set(SERVICES.map((s) => s.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/services" />

      <PageBanner
        eyebrow="Engineering Services"
        title="Full-Lifecycle Software Engineering Capabilities."
        description={`From initial UX architecture and web platforms to enterprise ERP, cloud infrastructure, and applied AI, ${BRAND.name} builds systems engineered for scale.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-12 pb-6 border-b border-white/15">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-11 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#88FF2A] text-black'
                    : 'bg-[#151414] border border-white/15 text-white/75 hover:border-[#88FF2A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">
            {filteredServices.map((service) => (
              <article
                key={service.slug}
                className="group grid grid-cols-1 md:grid-cols-[38%_62%] bg-[#0D0D0D] border border-white/20 hover:border-[#88FF2A]/60 rounded-[40px] overflow-hidden transition-colors"
              >
                <div className="bg-[#151414] md:rounded-[38px] m-2 flex flex-col items-center justify-center p-8 min-h-[200px] border border-white/10">
                  <span className="w-16 h-16 rounded-full bg-black border border-white/15 text-[#88FF2A] group-hover:bg-[#88FF2A] group-hover:text-black flex items-center justify-center transition-colors mb-4">
                    <ServiceIcon name={service.iconName} className="w-7 h-7" />
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider text-white/50 text-center">
                    {service.category}
                  </span>
                </div>

                <div className="p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-white group-hover:text-[#88FF2A] transition-colors mb-3">
                      <Link to={`/services/${service.slug}`}>{service.title}</Link>
                    </h2>
                    <p className="text-sm text-white/60 leading-relaxed mb-4">
                      {service.summary}
                    </p>
                    <p className="text-xs text-white/45 mb-7">
                      {service.technologies.slice(0, 4).join(' · ')}
                    </p>
                  </div>

                  <div>
                    <ThemeButton label="Read More" to={`/services/${service.slug}`} />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-white/65">
            <p>
              Unsure which engineering track or engagement structure fits your product roadmap?
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/pricing" className="font-semibold text-[#88FF2A] hover:underline">
                View Engagement Models
              </Link>
              <Link to="/projects" className="font-semibold text-white hover:text-[#88FF2A]">
                Inspect Architecture Prototypes
              </Link>
              <Link to="/contact" className="font-semibold text-white hover:text-[#88FF2A]">
                Contact Engineering
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
