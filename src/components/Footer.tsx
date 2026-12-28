import { Link } from 'react-router-dom';
import { ArrowUpRight, Facebook, Instagram, Linkedin } from 'lucide-react';
import { BRAND } from '../config/brand';
import { SERVICES } from '../data/services';
import { INSIGHTS } from '../data/insights';

/**
 * Recreates Edigitaal's signature `.footer-section`:
 * Floating dark rounded-t-[40px] container with top `Let's Talk [lime-pill-arrow] Work Together` banner
 * and structured multi-column navigation below.
 */
export function Footer() {
  return (
    <div className="bg-[#0D0D0D] pt-8">
      <footer className="mx-3 sm:mx-6 lg:mx-14 rounded-t-[40px] border border-b-0 border-white/15 bg-black text-white overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
          {/* Top Let's Talk Signature Wrapper */}
          <div className="py-14 lg:py-20 border-b border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <Link to="/" className="inline-flex items-center gap-3 text-white self-start" aria-label={`${BRAND.wordmark} Home`}>
              <span className="block h-10 w-[33px] shrink-0 overflow-hidden" aria-hidden="true">
                <img src="/Appvertex-240.png" alt="" width="120" height="40" loading="lazy" className="block h-10 w-auto max-w-none" />
              </span>
              <span className="font-display text-2xl font-bold tracking-tight">{BRAND.wordmark}</span>
            </Link>

            <div className="lets-talk-content">
              <h2 className="font-display text-[clamp(2.35rem,5vw,4.6rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white flex flex-wrap items-center gap-x-5 gap-y-3">
                <span>Let&apos;s Talk</span>
                <Link
                  to="/start-a-project"
                  aria-label={`Start a project with ${BRAND.name}`}
                  className="inline-flex items-center justify-center w-28 sm:w-40 h-12 sm:h-16 rounded-full bg-black border-[6px] border-[#88FF2A] text-white hover:bg-[#88FF2A] hover:text-black transition-colors"
                >
                  <ArrowUpRight className="w-6 h-6" />
                </Link>
                <span className="text-white/90 block w-full lg:w-auto">Work Together</span>
              </h2>
            </div>
          </div>

          {/* Multi-Column Footer Widgets */}
          <div className="py-14 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-sm">
                {BRAND.tagline} Partnering with CTOs, founders, and enterprise leaders across{' '}
                {BRAND.targetMarkets.slice(0, 7).join(', ')} and global markets.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/start-a-project"
                  className="inline-flex min-h-11 items-center gap-2 px-5 py-2.5 rounded-full bg-[#88FF2A] text-black text-xs font-semibold hover:bg-white transition-colors"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-11 items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-white text-xs font-semibold hover:border-[#88FF2A] hover:text-[#88FF2A] transition-colors"
                >
                  <span>Contact Us</span>
                </Link>
                <div className="flex items-center gap-2" aria-label="Social media links">
                <a href="https://www.facebook.com/theappsvertex" target="_blank" rel="noopener noreferrer" aria-label="The Apps Vertex on Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 hover:border-[#88FF2A] hover:bg-[#88FF2A] hover:text-black transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="https://www.instagram.com/theappsvertex/" target="_blank" rel="noopener noreferrer" aria-label="The Apps Vertex on Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 hover:border-[#88FF2A] hover:bg-[#88FF2A] hover:text-black transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="https://www.linkedin.com/company/theappsvertex/" target="_blank" rel="noopener noreferrer" aria-label="The Apps Vertex on LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 hover:border-[#88FF2A] hover:bg-[#88FF2A] hover:text-black transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white mb-5">
                Company
              </h3>
              <ul className="space-y-3 text-sm text-white/60">
                <li>
                  <Link to="/" className="hover:text-[#88FF2A] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#88FF2A] transition-colors">
                    About {BRAND.name}
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-[#88FF2A] transition-colors">
                    Projects
                  </Link>
                </li>
                <li><Link to="/technology" className="hover:text-[#88FF2A] transition-colors">Technology</Link></li>
                <li><Link to="/industries" className="hover:text-[#88FF2A] transition-colors">Industries</Link></li>
                <li><Link to="/solutions" className="hover:text-[#88FF2A] transition-colors">Solutions</Link></li>
                <li>
                  <Link to="/team" className="hover:text-[#88FF2A] transition-colors">
                    Team
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="hover:text-[#88FF2A] transition-colors">
                    Engagement Models
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-[#88FF2A] transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white mb-5">
                Services
              </h3>
              <ul className="space-y-3 text-sm text-white/60">
                {SERVICES.slice(0, 6).map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#88FF2A] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/services"
                    className="text-[#88FF2A] hover:underline font-medium inline-flex items-center gap-1"
                  >
                    <span>All Services</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
                  Latest Insights
                </h3>
                <ul className="space-y-3 text-sm text-white/60">
                  {INSIGHTS.slice(0, 3).map((article) => (
                    <li key={article.slug}>
                      <Link
                        to={`/insights/${article.slug}`}
                        className="hover:text-[#88FF2A] transition-colors line-clamp-1"
                      >
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white mb-2">
                  Core Technologies
                </h3>
                <p className="text-xs text-white/55 leading-relaxed">
                  React · Next.js · Angular · Node.js · NestJS · Python · FastAPI · PostgreSQL ·
                  MongoDB · AWS · Kubernetes
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="py-7 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
            <p>
              &copy; {BRAND.copyrightYear} {BRAND.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link to="/testimonials" className="hover:text-[#88FF2A] transition-colors">
                Commitments
              </Link>
              <Link to="/privacy-policy" className="hover:text-[#88FF2A] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-[#88FF2A] transition-colors">
                Terms and Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
