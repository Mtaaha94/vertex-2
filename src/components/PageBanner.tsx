import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SparkleIcon } from './SectionTitle';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: Array<{ label: string; to?: string }>;
}

export function PageBanner({ eyebrow, title, description, breadcrumbs }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0D0D0D] text-white border-b border-white/15 py-20 lg:py-28">
      {/* Subtle Edigitaal vertical lines & ambient glow */}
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
        className="ed-radial-glow absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px]"
      />

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 text-center">
        <div className="inline-flex items-center justify-center gap-2.5 mb-4">
          <SparkleIcon />
          <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#88FF2A]">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-display text-[clamp(2.25rem,4.8vw,4rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-balance max-w-4xl mx-auto mb-5">
          {title}
        </h1>

        <p className="text-base sm:text-lg text-white/65 leading-relaxed max-w-2xl mx-auto mb-8">
          {description}
        </p>

        <nav
          aria-label="Breadcrumb"
          className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/60"
        >
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-2">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-white/35" aria-hidden="true" />}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#88FF2A] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#88FF2A]">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
