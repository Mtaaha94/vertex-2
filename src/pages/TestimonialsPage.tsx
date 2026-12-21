import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { ENGINEERING_COMMITMENTS, VERIFIED_TESTIMONIALS } from '../data/team';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

export function TestimonialsPage() {
  const seo = STATIC_ROUTE_SEO['/testimonials'];

  return (
    <>
      <SeoHead
        title={seo.title}
        description={seo.description}
        path="/testimonials"
        noindex={Boolean(seo.noindex)}
      />

      <PageBanner
        eyebrow="Partner Standards"
        title={
          VERIFIED_TESTIMONIALS.length > 0
            ? 'What Our Partners Say.'
            : 'Our Engineering Commitment.'
        }
        description={
          VERIFIED_TESTIMONIALS.length > 0
            ? `Verified perspectives from organizations partnering with ${BRAND.name}.`
            : `${BRAND.name} publishes only verified partner testimonials. Explore the quality, transparency, and engineering commitments guiding every collaboration.`
        }
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Partner Commitments' }]}
      />

      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          {VERIFIED_TESTIMONIALS.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {VERIFIED_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="bg-[#151414] border border-white/15 rounded-[32px] p-8"
                >
                  <p className="text-base text-white leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="text-sm">
                    <div className="font-semibold text-[#88FF2A]">{item.authorName}</div>
                    <div className="text-white/55">
                      {item.role} · {item.organization}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="space-y-12">
              <div className="bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-10 max-w-3xl">
                <h2 className="font-display text-2xl font-semibold text-white mb-3">
                  Verified Testimonials Policy
                </h2>
                <p className="text-base text-white/65 leading-relaxed mb-5">
                  We do not display fabricated client quotes, synthetic star ratings, or unverified
                  reviews. As verified partner references are approved for public attribution, they
                  appear in this section.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#88FF2A] hover:underline"
                >
                  <span>Request a Technical Architecture Call</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ENGINEERING_COMMITMENTS.map((item) => (
                  <div
                    key={item.code}
                    className="bg-[#0D0D0D] border border-white/15 rounded-[32px] p-8"
                  >
                    <CheckCircle2 className="w-6 h-6 text-[#88FF2A] mb-4" />
                    <h3 className="font-display text-xl font-semibold text-white mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
