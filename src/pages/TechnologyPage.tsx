import { Link } from 'react-router-dom';
import { TECHNOLOGIES_BY_DOMAIN } from '../data/services';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

export function TechnologyPage() {
  const seo = STATIC_ROUTE_SEO['/technology'];
  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/technology" />
      <PageBanner eyebrow="Technology" title="Verified Engineering Technologies & Platforms." description="Explore the technology domains supported by the existing website and codebase. Technology choices are selected to fit each project rather than advertised as uniform practice." breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Technology' }]} />
      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECHNOLOGIES_BY_DOMAIN.map((domain) => (
            <article key={domain.id} className="bg-[#151414] border border-white/15 rounded-[32px] p-7">
              <h2 className="font-display text-2xl font-semibold mb-3">{domain.label}</h2>
              <p className="text-sm text-white/60 leading-relaxed mb-5">{domain.summary}</p>
              <div className="flex flex-wrap gap-2">{domain.items.map((item) => <span key={item} className="px-3 py-1.5 rounded-full border border-white/15 text-xs text-white/75">{item}</span>)}</div>
              {domain.id === 'mobile' && <Link to="/services/mobile-development" className="mt-5 inline-block text-sm font-semibold text-[#88FF2A] hover:underline">Explore Mobile Development</Link>}
              {domain.id === 'ai' && <Link to="/services/computer-vision" className="mt-5 inline-block text-sm font-semibold text-[#88FF2A] hover:underline">Explore Computer Vision</Link>}
            </article>
          ))}
        </div>
      </section>
      <FinalCtaBanner headingPrefix="Choose a Stack for" headingAccent="Your Requirements." description="We recommend technologies based on runtime requirements, maintainability, integration constraints, and your internal engineering environment." />
    </>
  );
}
