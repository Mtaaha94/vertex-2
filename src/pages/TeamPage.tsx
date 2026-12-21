import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { ENGINEERING_DISCIPLINES, TEAM_MEMBERS } from '../data/team';
import { SITE_MEDIA } from '../data/media';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { MediaFrame } from '../components/MediaFrame';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

export function TeamPage() {
  const seo = STATIC_ROUTE_SEO['/team'];

  return (
    <>
      <SeoHead
        title={seo.title}
        description={seo.description}
        path="/team"
        noindex={Boolean(seo.noindex)}
      />

      <PageBanner
        eyebrow="Engineering Organization"
        title="Meet the People Behind the Engineering."
        description={`Cross-functional product teams at ${BRAND.name} bring together architecture, UX design, full-stack engineering, and cloud stewardship.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Team' }]}
      />

      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          {TEAM_MEMBERS.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {TEAM_MEMBERS.map((member) => (
                <Link
                  key={member.slug}
                  to={`/team/${member.slug}`}
                  className="bg-[#151414] border border-white/15 rounded-[30px] p-7 hover:border-[#88FF2A] transition-colors"
                >
                  <h2 className="font-display text-xl font-semibold text-white mb-1">
                    {member.name}
                  </h2>
                  <p className="text-sm font-medium text-[#88FF2A] mb-3">{member.role}</p>
                  <p className="text-sm text-white/60 leading-relaxed mb-4">{member.bio}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    <span>View Profile</span>
                    <ArrowUpRight className="w-4 h-4 text-[#88FF2A]" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <MediaFrame
                  src={SITE_MEDIA.aboutCollaboration}
                  alt={`${BRAND.name} cross-functional engineering team`}
                  className="rounded-[40px] aspect-[4/3] border border-white/15"
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A]">
                  How Our Teams Operate
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                  Dedicated Cross-Functional Engineering Pods
                </h2>
                <p className="text-base text-white/65 leading-relaxed">
                  Public individual team biographies are published only for approved personnel.
                  Across every engagement, {BRAND.name} assigns senior technical specialists who
                  work directly with your product and engineering stakeholders—never filtered
                  through layers of non-technical account handoffs.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
                  {ENGINEERING_DISCIPLINES.map((discipline) => (
                    <div
                      key={discipline.code}
                      className="bg-[#151414] border border-white/15 rounded-[28px] p-6"
                    >
                      <span className="font-mono text-xs text-[#88FF2A] font-semibold block mb-2">
                        {discipline.code}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white mb-2">
                        {discipline.title}
                      </h3>
                      <p className="text-sm text-white/60 leading-relaxed">
                        {discipline.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-5 text-sm font-semibold">
                  <Link to="/services" className="text-[#88FF2A] hover:underline">
                    Explore Engineering Services
                  </Link>
                  <Link to="/pricing" className="text-white hover:text-[#88FF2A]">
                    Engagement Models
                  </Link>
                  <Link to="/about" className="text-white hover:text-[#88FF2A]">
                    About {BRAND.name}
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
