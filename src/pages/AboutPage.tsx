import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { TECHNOLOGIES_BY_DOMAIN } from '../data/services';
import { SITE_MEDIA } from '../data/media';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { MediaFrame } from '../components/MediaFrame';
import { SectionTitle } from '../components/SectionTitle';
import { ThemeButton } from '../components/ThemeButton';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

const PHILOSOPHY_PILLARS = [
  {
    code: '01',
    title: 'Product Thinking Meets Systems Discipline',
    detail:
      'Every line of code exists to solve a real operational or user problem. We bridge product discovery and software architecture so teams build the right system the first time.',
  },
  {
    code: '02',
    title: 'Clarity Over Unnecessary Complexity',
    detail:
      'We favor clean domain boundaries, readable abstractions, and proven infrastructure over hype-driven architectures that create long-term maintenance drag.',
  },
  {
    code: '03',
    title: 'Security & Maintainability From Day One',
    detail:
      'Access controls, schema validation, automated tests, and operational observability are built into initial milestones rather than bolted on before release.',
  },
  {
    code: '04',
    title: 'Direct Engineering Transparency',
    detail:
      'Stakeholders work directly with technical leads through structured sprint reviews, documented architectural decisions, and clear milestone tracking.',
  },
];

export function AboutPage() {
  const seo = STATIC_ROUTE_SEO['/about'];

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/about" />

      <PageBanner
        eyebrow={`About ${BRAND.name}`}
        title="Redefining Digital Engineering for a Better Tomorrow."
        description={`${BRAND.name} partners with CTOs, founders, and enterprise technology teams globally to design, build, and scale dependable software products.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* Introduction & Dual Visual */}
      <section className="bg-black text-white py-20 lg:py-28 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionTitle
                eyebrow="Who We Are"
                titlePrefix="Engineering Precision for"
                titleAccent="High-Stakes Initiatives."
              />
              <div className="bg-[#151414] border border-[#88FF2A]/35 rounded-[28px] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A] mb-2">
                  Company Positioning Summary
                </p>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  {BRAND.name} is an international software engineering and digital product
                  development partner specializing in custom software, web and mobile applications,
                  enterprise ERP modernization, backend APIs, data engineering, cloud DevOps, UI/UX
                  design, and applied AI systems for global organizations.
                </p>
              </div>
              <p className="text-base text-white/65 leading-relaxed">
                We collaborate with CTOs, CIOs, startup founders, and technology leaders through
                structured remote delivery across time zones—turning complex operational rules and
                fragmented workflows into maintainable software platforms for international businesses.
              </p>
              <p className="text-base text-white/60 leading-relaxed">
                Rather than making unverified claims or pushing one-size-fits-all templates, we
                focus on sound architecture, modular delivery across our{' '}
                <Link to="/services" className="text-[#88FF2A] hover:underline font-medium">
                  11 core engineering capabilities
                </Link>
                , and clear milestone accountability from discovery through production ownership.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <ThemeButton label="Discuss Your Initiative" to="/start-a-project" />
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 h-12 rounded-full border border-white/25 text-white text-sm font-semibold hover:border-[#88FF2A] hover:text-[#88FF2A] transition-colors"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <MediaFrame
                src={SITE_MEDIA.aboutCollaboration}
                alt={`${BRAND.name} engineering leaders collaborating on software architecture`}
                className="rounded-[36px] aspect-[4/3] sm:aspect-[3/4] border border-white/15"
              />
              <MediaFrame
                src={SITE_MEDIA.aboutArchitecture}
                alt="Minimalist studio workspace representing disciplined software systems architecture"
                className="rounded-[36px] aspect-[4/3] sm:aspect-[3/4] border border-white/15 sm:mt-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#0D0D0D] text-white py-20 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A] mb-3">
              Our Mission
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-4">
              Build Software That Earns Long-Term Trust
            </h2>
            <p className="text-base text-white/65 leading-relaxed">
              Deliver digital products and enterprise platforms grounded in sound architecture,
              honest communication, and clean engineering craftsmanship—giving business leaders
              software their teams can rely on and evolve with confidence.
            </p>
          </div>

          <div className="bg-black border border-white/20 rounded-[36px] p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A] mb-3">
              Our Vision
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-4">
              A Dependable Technical Partner Across Markets
            </h2>
            <p className="text-base text-white/65 leading-relaxed">
              Become the engineering partner of choice for technology decision-makers seeking
              senior architectural rigor, responsive cross-border collaboration, and lasting
              product quality.
            </p>
          </div>
        </div>
      </section>

      {/* Engineering Philosophy & How We Work */}
      <section className="bg-black text-white py-20 lg:py-28 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <SectionTitle
            eyebrow="Engineering Philosophy"
            titlePrefix="How We Design, Build, and"
            titleAccent="Steward Software."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-9"
              >
                <span className="font-mono text-xs text-[#88FF2A] font-semibold block mb-3">
                  {pillar.code}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve & Verifiable Differentiators */}
      <section className="bg-[#0D0D0D] text-white py-20 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-10 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A]">
              Organizations We Serve
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Built for Startups, SMBs &amp; Enterprise Teams
            </h2>
            <ul className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed">
              <li>
                <strong className="text-white">Startup Founders:</strong> Greenfield MVP architecture,
                rapid product validation, and clean React, Next.js, or Node.js foundations ready to
                scale.
              </li>
              <li>
                <strong className="text-white">Growing SMBs &amp; Mid-Market Firms:</strong> Custom
                operational software, B2B portals, and automated workflows replacing spreadsheets and
                disconnected SaaS tools.
              </li>
              <li>
                <strong className="text-white">Enterprise CTOs &amp; CIOs:</strong> Incremental
                legacy ERP modernization, reliable backend APIs, data engineering pipelines, cloud
                DevOps, and embedded dedicated engineering teams.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-black border border-white/20 rounded-[36px] p-8 sm:p-10 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A]">
              Verifiable Delivery Criteria
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              How Our Engineering Approach Differs
            </h2>
            <ul className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed">
              <li>
                <strong className="text-white">Direct Senior Architecture Access:</strong> Technical
                leads participate directly in discovery, scoping, and sprint execution rather than
                handing off to unaligned subcontractors.
              </li>
              <li>
                <strong className="text-white">Clear Intellectual Property Terms:</strong>{' '}
                Agreed custom deliverables, source code, and project documentation are transferred
                under the engagement agreement upon milestone settlement. Pre-existing tools,
                reusable libraries, open-source dependencies, and third-party software retain their
                applicable licenses or contract terms.
              </li>
              <li>
                <strong className="text-white">Scope-Validated Proposals &amp; Honest Disclosures:</strong>{' '}
                Estimates derive from documented specifications, and conceptual showcase prototypes
                remain clearly labeled rather than presented as client deployments.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Technology Capabilities */}
      <section className="bg-[#151414] text-white py-20 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Technology Capabilities"
              titlePrefix="Full-Stack Breadth Across"
              titleAccent="Modern Platforms."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#88FF2A] hover:underline"
            >
              <span>Explore Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGIES_BY_DOMAIN.map((group) => (
              <div key={group.id} className="bg-black border border-white/15 rounded-[30px] p-7">
                <h3 className="font-display text-lg font-semibold text-white mb-4">
                  {group.label}
                </h3>
                <ul className="space-y-2.5 text-sm text-white/70">
                  {group.items.map((tech) => (
                    <li key={tech} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#88FF2A] shrink-0" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm text-white/65">
            <span>Explore how our architecture approach applies across industries and engagements.</span>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/projects" className="font-semibold text-[#88FF2A] hover:underline">
                Architecture Showcases
              </Link>
              <Link to="/pricing" className="font-semibold text-white hover:text-[#88FF2A]">
                Engagement Models
              </Link>
              <Link to="/faq" className="font-semibold text-white hover:text-[#88FF2A]">
                Engineering FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black text-white py-20 border-t border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="bg-[#151414] border border-[#88FF2A]/30 rounded-[32px] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A]">Company Leadership</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">Founded by {BRAND.founderName}</h2>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                {BRAND.founderName} founded {BRAND.name} to help businesses turn complex requirements into dependable software products. The company focuses on web and mobile applications, custom software, AI/ML, enterprise platforms, APIs, data, cloud engineering, blockchain, and computer vision.
              </p>
              <p className="text-sm text-white/60 leading-relaxed">
                {BRAND.name} collaborates remotely with clients across {BRAND.targetMarkets.slice(0, 7).join(', ')} and other global markets.
              </p>
            </div>
            <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A]">Official Website & Contact</p>
              <a href={BRAND.canonicalOrigin} className="block text-white hover:text-[#88FF2A] transition-colors">theappsvertex.com</a>
              {BRAND.verifiedContact.email && (
                <a href={`mailto:${BRAND.verifiedContact.email}`} className="block text-white hover:text-[#88FF2A] transition-colors">{BRAND.verifiedContact.email}</a>
              )}
              <div className="flex flex-wrap gap-3 pt-2">
                {BRAND.socialProfiles.map((url) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="text-xs text-[#88FF2A] hover:underline">
                    {url.includes('linkedin.com') ? 'LinkedIn' : url.includes('instagram.com') ? 'Instagram' : 'Facebook'}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
