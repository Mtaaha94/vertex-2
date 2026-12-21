import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SeoHead } from '../components/SeoHead';
import { SparkleIcon } from '../components/SectionTitle';
import { ThemeButton } from '../components/ThemeButton';

export function NotFoundPage() {
  const seo = STATIC_ROUTE_SEO['/404'];

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/404" noindex />

      <section className="relative overflow-hidden bg-black text-white py-28 lg:py-36">
        <div
          aria-hidden="true"
          className="absolute inset-0 max-w-[1440px] mx-auto px-8 flex justify-between pointer-events-none opacity-25"
        >
          <span className="w-px h-full bg-white/15" />
          <span className="w-px h-full bg-white/15 hidden sm:block" />
          <span className="w-px h-full bg-white/15 hidden md:block" />
          <span className="w-px h-full bg-white/15" />
        </div>
        <div
          aria-hidden="true"
          className="ed-radial-glow absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[520px]"
        />

        <div className="relative max-w-[920px] mx-auto px-5 sm:px-8 text-center">
          <div className="inline-flex items-center justify-center gap-2.5 mb-5">
            <SparkleIcon />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#88FF2A]">
              Error 404
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] mb-6">
            The Page You Requested{' '}
            <span className="italic font-normal text-[#88FF2A]">Could Not Be Found.</span>
          </h1>

          <p className="text-base sm:text-lg text-white/65 leading-relaxed max-w-xl mx-auto mb-10">
            The route may have moved or does not exist. Explore our core engineering services,
            illustrative architecture showcases, or return to the homepage.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <ThemeButton label="Return Home" to="/" />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 h-12 rounded-full border border-white/20 text-white text-sm font-semibold hover:border-[#88FF2A] hover:text-[#88FF2A] transition-colors"
            >
              <span>Browse Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
