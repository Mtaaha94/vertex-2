import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CloudCog,
  Compass,
  Cpu,
  Layers,
  Lock,
  MessageSquareCode,
  Quote,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { HOME_SERVICES, SERVICES, TECHNOLOGIES_BY_DOMAIN } from '../data/services';
import { SHOWCASE_PROJECTS } from '../data/projects';
import { INSIGHTS } from '../data/insights';
import { HOME_DIRECT_ANSWERS } from '../data/faqPricing';
import {
  ENGINEERING_COMMITMENTS,
  ENGINEERING_DISCIPLINES,
  TEAM_MEMBERS,
  VERIFIED_TESTIMONIALS,
} from '../data/team';
import { getInsightMedia, SITE_MEDIA } from '../data/media';
import { SeoHead } from '../components/SeoHead';
import { MediaFrame } from '../components/MediaFrame';
import { ServiceIcon } from '../components/ServiceIcon';
import { SectionTitle, SparkleIcon } from '../components/SectionTitle';
import { ThemeButton } from '../components/ThemeButton';
import { RotatingStamp } from '../components/RotatingStamp';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { RevealBlock } from '../components/RevealBlock';

const MARQUEE_ITEMS = [
  'Web Application Development',
  'Custom Software Engineering',
  'Mobile App Development',
  'AI & Computer Vision',
  'Enterprise ERP Systems',
  'Cloud & DevOps',
];

const FEATURE_CAPABILITIES = [
  {
    code: '01',
    title: 'Product Engineering',
    tags: [
      { label: 'Web Applications', to: '/services/web-development' },
      { label: 'UI/UX Design', to: '/services/ui-ux-design' },
    ],
  },
  {
    code: '02',
    title: 'Enterprise Architecture',
    tags: [
      { label: 'Enterprise & ERP', to: '/services/enterprise-software' },
      { label: 'Backend & APIs', to: '/services/backend-api-development' },
    ],
  },
  {
    code: '03',
    title: 'Intelligent Automation',
    tags: [
      { label: 'AI & Machine Learning', to: '/services/ai-machine-learning' },
      { label: 'Computer Vision', to: '/services/computer-vision' },
    ],
  },
  {
    code: '04',
    title: 'Scalable Cloud Systems',
    tags: [
      { label: 'Cloud & DevOps', to: '/services/cloud-devops' },
      { label: 'Data & Analytics', to: '/services/data-engineering' },
    ],
  },
];

const SKILL_BAR_DOMAINS = [
  {
    domainId: 'frontend',
    label: 'Frontend Engineering',
    stackTag: 'React · Next.js · TypeScript',
    widthClass: 'w-[86%]',
    tone: 'lime' as const,
  },
  {
    domainId: 'backend',
    label: 'Backend & API Systems',
    stackTag: 'Node.js · NestJS · FastAPI',
    widthClass: 'w-[92%]',
    tone: 'white' as const,
  },
  {
    domainId: 'ai',
    label: 'AI & Data Pipelines',
    stackTag: 'LLMs · Vision · PostgreSQL',
    widthClass: 'w-[96%]',
    tone: 'lime' as const,
  },
  {
    domainId: 'cloud',
    label: 'Cloud & DevOps',
    stackTag: 'AWS · Docker · Kubernetes',
    widthClass: 'w-full',
    tone: 'white' as const,
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    code: '01',
    title: 'Business-Focused Engineering & Product Architecture',
    description:
      'Every architectural decision aligns directly with operational workflows, release velocity, and long-term total cost of ownership.',
    icon: Compass,
  },
  {
    code: '02',
    title: 'Scalable System Boundaries',
    description:
      'Modular domains, indexed schemas, and resilient API contracts built for predictable growth.',
    icon: TrendingUp,
  },
  {
    code: '03',
    title: 'Transparent Engineering Cadence',
    description: 'Direct collaboration with technical leads and documented sprint milestones.',
    icon: MessageSquareCode,
  },
  {
    code: '04',
    title: 'Security-Conscious Delivery',
    description: 'Least-privilege access, input validation, and dependency checks integrated in CI.',
    icon: Lock,
  },
  {
    code: '05',
    title: 'Long-Term Technical Stewardship',
    description: 'Clean repositories, runbooks, and structured onboarding well past launch.',
    icon: Users,
  },
];

const ENGINEERING_PRINCIPLES = [
  {
    number: '01',
    title: 'Maintainable Architecture',
    pillar: 'Structural Clarity',
    description:
      'Modular codebases, explicit domain contracts, and readable abstractions that empower future teams to ship confidently.',
    icon: Layers,
  },
  {
    number: '02',
    title: 'Secure Development',
    pillar: 'Defense in Depth',
    description:
      'Zero-trust boundary validation, encrypted credential handling, role-scoped permissions, and automated dependency auditing.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Performance Engineering',
    pillar: 'Predictable Latency',
    description:
      'Disciplined query indexing, deliberate payload sizing, asset optimization, and observability instrumentation.',
    icon: CloudCog,
  },
];

const PROCESS_STEPS = [
  {
    step: 'Step 01',
    title: 'Discovery & Strategy',
    description: 'Understand business requirements, users, constraints, and technical goals.',
    icon: Compass,
  },
  {
    step: 'Step 02',
    title: 'Planning & Architecture',
    description: 'Define product scope, system architecture, data models, and delivery roadmap.',
    icon: Layers,
  },
  {
    step: 'Step 03',
    title: 'Design & Engineering',
    description: 'Build, integrate, and test the digital product through iterative milestones.',
    icon: Cpu,
  },
  {
    step: 'Step 04',
    title: 'Launch & Evolution',
    description: 'Deploy to resilient cloud infrastructure, monitor telemetry, and continuously improve.',
    icon: TrendingUp,
  },
];

const ECOSYSTEM_STACK = [
  'REACT',
  'NEXT.JS',
  'NODE.JS',
  'PYTHON',
  'POSTGRESQL',
  'AWS',
  'KUBERNETES',
];

const PROJECT_FILTERS = [
  'All',
  'Commerce & Trading',
  'Field Operations',
  'Logistics & Telematics',
] as const;

export function HomePage() {
  const [activeTechDomainId, setActiveTechDomainId] = useState<string>(TECHNOLOGIES_BY_DOMAIN[0].id);
  const [servicePage, setServicePage] = useState(0);
  const [activeProjectCategory, setActiveProjectCategory] =
    useState<(typeof PROJECT_FILTERS)[number]>('All');
  const [commitmentIdx, setCommitmentIdx] = useState(0);

  const seo = STATIC_ROUTE_SEO['/'];

  const activeTechDomain =
    TECHNOLOGIES_BY_DOMAIN.find((g) => g.id === activeTechDomainId) || TECHNOLOGIES_BY_DOMAIN[0];

  // Build exact 3x3 circular matrix (3 decorative photos + 6 tech tiles) inspired by Edigitaal skill-left-items
  const techMatrixSlots = Array.from({ length: 9 }, (_, index) => {
    if (index === 0) return { type: 'photo' as const, src: SITE_MEDIA.heroStudio, alt: '' };
    if (index === 4) {
      return {
        type: 'photo' as const,
        src: SITE_MEDIA.aboutCollaboration,
        alt: '',
      };
    }
    if (index === 6) {
      return { type: 'photo' as const, src: SITE_MEDIA.insightEditorial, alt: '' };
    }
    const techIndexMap: Record<number, number> = { 1: 0, 2: 1, 3: 2, 5: 3, 7: 4, 8: 5 };
    const label = activeTechDomain.items[techIndexMap[index] % activeTechDomain.items.length];
    return { type: 'tech' as const, label };
  });

  // Paginated pairs for Services (matches Edigitaal horizontal 2-up card deck + pager dots)
  const servicePairs: (typeof HOME_SERVICES)[] = [];
  for (let i = 0; i < HOME_SERVICES.length; i += 2) {
    servicePairs.push(HOME_SERVICES.slice(i, i + 2));
  }
  const activeServicePair = servicePairs[servicePage % servicePairs.length] || servicePairs[0];

  const visibleProjects =
    activeProjectCategory === 'All'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((p) => p.category === activeProjectCategory);

  const activeItems =
    VERIFIED_TESTIMONIALS.length > 0 ? VERIFIED_TESTIMONIALS : ENGINEERING_COMMITMENTS;
  const totalSlides = activeItems.length;
  const currentCommitment = ENGINEERING_COMMITMENTS[commitmentIdx % ENGINEERING_COMMITMENTS.length];

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/" ogType="website" />

      {/* SECTION 1: HERO (Edigitaal .hero-1 oversized display + frosted glass pill + overlapping image) */}
      <section className="relative overflow-hidden bg-black text-white pt-14 pb-20 lg:py-28">
        {/* Background vertical grid hairlines */}
        <div
          aria-hidden="true"
          className="absolute inset-0 max-w-[1440px] mx-auto px-8 flex justify-between pointer-events-none opacity-25"
        >
          <span className="w-px h-full bg-white/15" />
          <span className="w-px h-full bg-white/15 hidden sm:block" />
          <span className="w-px h-full bg-white/15 hidden md:block" />
          <span className="w-px h-full bg-white/15" />
        </div>

        {/* Radial Lime Glow */}
        <div
          aria-hidden="true"
          className="ed-radial-glow absolute -top-24 right-[-8%] w-[820px] h-[820px]"
        />

        <div className="relative max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-12 items-center gap-10 xl:gap-0">
            {/* Left Oversized Display Lockup */}
            <div className="xl:col-span-9 relative z-20">
              <div className="inline-flex items-center gap-2.5 mb-5">
                <SparkleIcon />
                <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-white/85">
                  {BRAND.heroEyebrow}
                </span>
              </div>

              <div className="grid grid-cols-1 min-[600px]:max-[1479px]:grid-cols-[max-content_minmax(0,1fr)] gap-x-4 sm:gap-x-8">
                <h1 className="col-span-full grid grid-cols-subgrid font-display uppercase tracking-[-0.03em] leading-[0.95]">
                  <span className="col-span-full block text-[clamp(3rem,8.4vw,8.2rem)] font-medium text-white">
                    Scalable
                  </span>

                  {/* Signature Frosted Pill Badge inside Giant Title */}
                  <span className="relative w-fit self-center mt-2 sm:mt-3 inline-flex items-center justify-center px-7 sm:px-11 py-3 sm:py-5 rounded-full bg-white/10 backdrop-blur-[30px] border border-white/25 text-[#88FF2A] text-[clamp(1.65rem,3.6vw,3.6rem)] font-medium tracking-[-0.02em] shadow-2xl">
                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute -inset-1.5 rounded-full border border-white/15 pointer-events-none"
                    />
                    Digital
                  </span>

                  <span className="min-[600px]:max-[1479px]:col-start-2 mt-2 sm:mt-3 ed-hero-gradient-text text-[clamp(3rem,8.4vw,8.2rem)] font-medium">
                    Products
                  </span>
                </h1>

                <div className="min-[600px]:max-[1479px]:col-start-2 mt-10 xl:mt-14 max-w-md space-y-6">
                  <p className="font-display text-lg sm:text-xl font-medium text-white leading-snug">
                    {BRAND.heroHeadline}
                  </p>
                  <p className="text-base text-white/65 leading-relaxed">{BRAND.heroDescription}</p>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <ThemeButton label="Discuss Your Project" to="/start-a-project" />
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 px-6 h-12 rounded-full border border-white/25 text-white text-sm font-semibold hover:border-[#88FF2A] hover:text-[#88FF2A] transition-colors whitespace-nowrap"
                    >
                      <span>Explore Work</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Overlapping Visual Column matching .hero-1 .hero-image */}
            <div className="xl:col-span-3 xl:-ml-44 relative z-10">
              <div className="relative">
                <div className="relative rounded-[28px] overflow-hidden border border-white/15 aspect-[4/5] xl:h-[560px] xl:w-[420px] max-w-full bg-[#151414]">
                  <MediaFrame
                    src={SITE_MEDIA.heroStudio}
                    alt={`${BRAND.name} software engineering environment and architecture workstation`}
                    loading="eager"
                    priority
                    className="w-full h-full"
                  />
                  {/* Edigitaal left-edge vignette fade so giant text stays readable */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent pointer-events-none"
                  />
                </div>

                {/* Floating Capability Capsule (.hero-info float-bob-y) - zero fake ratings */}
                <div className="animate-float-bob-y hidden sm:flex items-center gap-4 bg-[#151414]/95 backdrop-blur-md border border-white/20 rounded-full px-6 py-3.5 absolute bottom-10 -left-10 xl:left-auto xl:-right-8 z-30 shadow-2xl">
                  <span className="w-10 h-10 rounded-full bg-[#88FF2A] text-black flex items-center justify-center shrink-0">
                    <SparkleIcon className="w-4 h-4" />
                  </span>
                  <div className="pr-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#88FF2A]">
                      Global Delivery
                    </div>
                    <div className="text-xs text-white/80 whitespace-nowrap">
                      USA · UK · UAE · KSA · Qatar · Bahrain · Oman
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BRIGHT LIME MARQUEE (Edigitaal .marquee-section with black text on #88FF2A) */}
      <section
        className="bg-[#88FF2A] text-black py-7 lg:py-9 overflow-hidden marquee-wrapper border-y border-black/15"
        aria-label="Core Engineering Capabilities"
      >
        <div className="animate-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dup}-${item}`} className="flex items-center shrink-0">
                  <SparkleIcon className="w-6 h-6 text-black mx-8 shrink-0" />
                  <span className="font-display text-2xl sm:text-4xl font-medium tracking-tight whitespace-nowrap text-black">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: ABOUT THE APPS VERTEX + PANORAMIC VIDEO/SHOWCASE STRIP (Edigitaal .about-section) */}
      <section className="relative bg-black text-white pt-24 pb-20 lg:py-32 overflow-hidden">
        {/* Giant Vertical Stroke Watermark */}
        <div
          aria-hidden="true"
          className="hidden 2xl:block ed-stroke-title ed-writing-vertical font-display text-[220px] font-bold uppercase tracking-[-0.04em] leading-none absolute top-28 -right-6 opacity-45 pointer-events-none select-none"
        >
          About
        </div>

        <div
          aria-hidden="true"
          className="ed-radial-glow absolute bottom-20 right-[-12%] w-[720px] h-[720px]"
        />

        <div className="relative max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Dual Overlapping Images + Circular Stamp */}
            <div className="lg:col-span-6">
              <div className="relative grid grid-cols-12 gap-5 items-center">
                <div className="col-span-7">
                  <MediaFrame
                    src={SITE_MEDIA.aboutCollaboration}
                    alt={`${BRAND.name} solution architects reviewing technical schematics`}
                    className="rounded-[40px] aspect-[3/4] border border-white/15"
                  />
                </div>
                <div className="col-span-5 pt-14">
                  <MediaFrame
                    src={SITE_MEDIA.aboutArchitecture}
                    alt="Modern architectural engineering studio"
                    className="rounded-[36px] aspect-[3/4] border border-white/15"
                  />
                </div>

                <div className="hidden sm:block absolute bottom-3 left-1/2 -translate-x-1/2 z-10">
                  <RotatingStamp
                    text="· Engineering Discipline · Product Thinking "
                    size={168}
                    centerContent={
                      <span className="font-display text-lg font-bold text-[#88FF2A]">
                        {BRAND.wordmark}
                      </span>
                    }
                  />
                </div>
              </div>
            </div>

            {/* Right About Copy + Bordered Box */}
            <div className="lg:col-span-6">
              <RevealBlock>
                <SectionTitle
                  eyebrow="Who We Are"
                  titlePrefix="Redefining Digital Engineering For"
                  titleAccent="A Better Tomorrow."
                  className="mb-6"
                />

                <p className="text-base sm:text-lg text-white/65 leading-relaxed mb-7">
                  {BRAND.name} is a global software engineering and digital product partner serving
                  CTOs, founders, and enterprise technology teams across the USA, UK, UAE, Saudi
                  Arabia, Qatar, Bahrain, and Oman—building custom web applications, enterprise ERP
                  systems, mobile apps, cloud DevOps foundations, and applied AI workflows.
                </p>

                <div className="bg-[#151414] border border-white/15 rounded-[28px] p-7 sm:p-8 mb-9">
                  <p className="font-display text-base sm:text-lg font-medium text-white leading-relaxed">
                    We solve operational bottlenecks, legacy system fragmentation, and manual workflow
                    overhead by combining product thinking, clean full-stack architecture, and
                    transparent milestone delivery.
                  </p>
                </div>

                <ThemeButton label="Discover More" to="/about" />
              </RevealBlock>
            </div>
          </div>

          {/* Panoramic Showcase Banner matching .about-image-video */}
          <div className="relative mt-20 lg:mt-28 rounded-[36px] overflow-hidden border border-white/15 bg-[#151414]">
            <MediaFrame
              src={SITE_MEDIA.aboutArchitecture}
              alt=""
              decorative
              className="w-full h-[300px] sm:h-[380px] lg:h-[440px]"
              imgClassName="opacity-70"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute -left-36 top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border-[40px] border-[#88FF2A]/35 blur-[2px] pointer-events-none"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
              <Link
                to="/about"
                aria-label={`Explore ${BRAND.name} engineering approach`}
                className="relative w-24 h-24 rounded-full bg-[#88FF2A] text-black flex items-center justify-center hover:bg-white transition-colors mb-5"
              >
                <span
                  aria-hidden="true"
                  className="animate-ripple-pulse absolute inset-0 rounded-full border-2 border-[#88FF2A]"
                />
                <ArrowUpRight className="w-8 h-8" />
              </Link>
              <span className="font-display text-xl sm:text-2xl font-semibold text-white">
                Explore Our Engineering Philosophy
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURES (Edigitaal .feature-section1 with center vertical hairline & hover lime bar) */}
      <section className="relative bg-black text-white py-20 lg:py-28 border-t border-white/15 overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-white/15 pointer-events-none"
        />

        {/* Giant Top-Right Outlined Watermark */}
        <div
          aria-hidden="true"
          className="hidden lg:block ed-stroke-title font-display text-[130px] xl:text-[180px] font-bold uppercase tracking-[-0.04em] leading-none absolute top-16 right-8 opacity-45 pointer-events-none select-none"
        >
          Features
        </div>

        <div className="relative max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="max-w-lg mb-14">
            <SectionTitle
              eyebrow="Core Capabilities"
              titlePrefix="Our Exciting and"
              titleAccent="Powerful Features."
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 lg:pr-10">
              <div className="rounded-[40px] overflow-hidden border border-white/15 bg-[#151414]">
                <MediaFrame
                  src={SITE_MEDIA.insightEditorial}
                  alt="Modular system architecture representation"
                  className="aspect-[4/3]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-10">
              <ul className="divide-y divide-white/20 border-y border-white/20">
                {FEATURE_CAPABILITIES.map((feature) => (
                  <li
                    key={feature.code}
                    className="group relative py-9 sm:py-11 pl-6 sm:pl-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    {/* Edigitaal hover vertical lime accent pill */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-20 rounded-full bg-[#88FF2A] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />

                    <h3 className="font-display text-2xl sm:text-[28px] font-medium text-white group-hover:text-[#88FF2A] transition-colors">
                      {feature.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 text-sm text-white/75">
                      <Link
                        to={feature.tags[0].to}
                        className="hover:text-[#88FF2A] transition-colors"
                      >
                        {feature.tags[0].label}
                      </Link>
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#88FF2A] shrink-0"
                      />
                      <Link
                        to={feature.tags[1].to}
                        className="hover:text-[#88FF2A] transition-colors"
                      >
                        {feature.tags[1].label}
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SERVICES (Edigitaal .service-one centered header + 2-up horizontal 44/56 deck + dots) */}
      <section className="bg-[#151414] text-white py-20 lg:py-28 border-t border-white/15">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <SectionTitle
            eyebrow="Our Services"
            titlePrefix="What We Are Offering to"
            titleAccent="Our Global Clients."
            align="center"
            className="mb-14"
          />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">
            {activeServicePair.map((service) => (
              <article
                key={service.slug}
                className="group grid grid-cols-1 md:grid-cols-[42%_58%] bg-black border border-white/20 hover:border-[#88FF2A]/60 rounded-[40px] overflow-hidden transition-colors"
              >
                <div className="bg-[#151414] md:rounded-[38px] m-2 flex flex-col items-center justify-center p-8 min-h-[220px] border border-white/10">
                  <span className="w-16 h-16 rounded-full bg-black border border-white/15 text-[#88FF2A] group-hover:bg-[#88FF2A] group-hover:text-black flex items-center justify-center transition-colors mb-4">
                    <ServiceIcon name={service.iconName} className="w-7 h-7" />
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider text-white/50 text-center">
                    {service.category}
                  </span>
                </div>

                <div className="p-7 sm:p-10 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-white/60 block mb-2">
                      {service.shortTitle}
                    </span>
                    <h3 className="font-display text-2xl sm:text-[28px] font-medium text-white group-hover:text-[#88FF2A] transition-colors pb-6 mb-6 border-b border-white/15 leading-snug">
                      <Link to={`/services/${service.slug}`}>{service.title}</Link>
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed mb-8">{service.summary}</p>
                  </div>

                  <div>
                    <ThemeButton label="Read More" to={`/services/${service.slug}`} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Edigitaal style pagination dots + full catalog CTA */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Service slides">
              {servicePairs.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={servicePage === idx}
                  aria-label={`Show services group ${idx + 1}`}
                  onClick={() => setServicePage(idx)}
                  className="w-11 h-11 inline-flex items-center justify-center cursor-pointer"
                >
                  <span className={`h-2.5 rounded-full transition-all ${
                    servicePage === idx
                      ? 'w-9 bg-[#88FF2A]'
                      : 'w-2.5 bg-white/25'
                  }`} />
                </button>
              ))}
            </div>

            <ThemeButton label="Explore All 11 Services" to="/services" variant="outline" />
          </div>

          {/* Complete Crawlable Service Directory Strip */}
          <div className="mt-10 pt-8 border-t border-white/15">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
                Full Engineering Service Directory
              </p>
              <Link to="/pricing" className="text-xs font-semibold text-[#88FF2A] hover:underline">
                View Engagement Models
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="px-4 py-2 rounded-full bg-black border border-white/15 hover:border-[#88FF2A] text-xs font-medium text-white/80 hover:text-[#88FF2A] transition-colors"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TECHNOLOGIES & EXPERTISE (Edigitaal .skill-section1 3x3 circle matrix + lime/white staggered domain bars) */}
      <section className="relative bg-[#151414] text-white py-20 lg:py-28 border-t border-white/15 overflow-hidden">
        <div
          aria-hidden="true"
          className="ed-radial-glow absolute -left-40 top-0 w-[640px] h-[640px]"
        />

        <div className="relative max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Symmetrical 3x3 Circular Matrix (.skill-left-items) */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-[490px] mx-auto lg:mx-0">
                {techMatrixSlots.map((slot, idx) =>
                  slot.type === 'photo' ? (
                    <div
                      key={`photo-${idx}`}
                      className="aspect-square rounded-full overflow-hidden border border-white/15"
                    >
                      <MediaFrame src={slot.src} alt="" decorative className="w-full h-full" />
                    </div>
                  ) : (
                    <div
                      key={`tech-${idx}`}
                      className="aspect-square rounded-full bg-black border border-white/15 hover:border-[#88FF2A] flex flex-col items-center justify-center p-3 text-center transition-colors"
                    >
                      <SparkleIcon className="w-4 h-4 text-[#88FF2A] mb-2 shrink-0" />
                      <span className="font-display text-xs sm:text-sm font-medium text-white leading-tight">
                        {slot.label}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Right: Staggered Lime & White Horizontal Domain Bars (inspired by .skill-feature) */}
            <div className="lg:col-span-7 space-y-6">
              <SectionTitle
                eyebrow="Our Stack & Skill"
                titlePrefix="Innovating Through"
                titleAccent="Engineering Expertise."
              />

              <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-2xl">
                Select any engineering track below to inspect its core technologies. Every choice is
                grounded in production reliability—never inflated vanity scores.
              </p>

              <div className="space-y-4 pt-2">
                {SKILL_BAR_DOMAINS.map((bar) => {
                  const isSelected = activeTechDomainId === bar.domainId;
                  const barBg =
                    bar.tone === 'lime'
                      ? 'bg-[#88FF2A] text-black'
                      : 'bg-white text-black hover:bg-[#88FF2A]';
                  return (
                    <button
                      key={bar.domainId}
                      type="button"
                      onClick={() => setActiveTechDomainId(bar.domainId)}
                      className="block w-full text-left border-b border-white/15 pb-3 group cursor-pointer"
                    >
                      <div
                        className={`${bar.widthClass} ${barBg} rounded-full px-6 py-4 flex flex-wrap items-center justify-between gap-2 transition-all ${
                          isSelected ? 'ring-2 ring-[#88FF2A] ring-offset-2 ring-offset-[#151414]' : ''
                        }`}
                      >
                        <span className="font-display text-base sm:text-lg font-semibold text-black">
                          {bar.label}
                        </span>
                        <span className="font-mono text-xs sm:text-sm font-medium text-black/80">
                          {bar.stackTag}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Additional quick domain switcher pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {TECHNOLOGIES_BY_DOMAIN.map((domain) => (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setActiveTechDomainId(domain.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      activeTechDomainId === domain.id
                        ? 'bg-[#88FF2A] text-black'
                        : 'bg-black border border-white/20 text-white/75 hover:border-[#88FF2A]'
                    }`}
                  >
                    {domain.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: FEATURED CASE STUDIES (Edigitaal .case-one sticky left + 2-column staggered asymmetric grid) */}
      <section className="relative bg-[#0D0D0D] text-white py-20 lg:py-28 border-t border-white/15 overflow-hidden">
        <div
          aria-hidden="true"
          className="ed-radial-glow absolute -top-24 -left-40 w-[760px] h-[760px]"
        />

        <div className="relative max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <SectionTitle
                eyebrow="Featured Projects"
                titlePrefix="Case Studies That"
                titleAccent="Reflect Our Expertise."
              />

              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Each showcase below is an illustrative architecture prototype built to demonstrate
                domain modeling and engineering rigor.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {PROJECT_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveProjectCategory(cat)}
                    className={`min-h-11 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      activeProjectCategory === cat
                        ? 'bg-[#88FF2A] text-black'
                        : 'bg-black border border-white/20 text-white/80 hover:border-[#88FF2A]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <ThemeButton label="See All Case Studies" to="/projects" />
              </div>

              <div
                aria-hidden="true"
                className="hidden xl:block absolute top-full left-0 mt-6 ed-stroke-title ed-writing-vertical font-display text-[130px] font-bold uppercase tracking-[-0.04em] leading-none opacity-40 select-none pointer-events-none"
              >
                Case Studies
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {visibleProjects.map((project, idx) => (
                  <article
                    key={project.slug}
                    className={`group border-b border-white/20 pb-8 ${
                      idx % 2 === 1 ? 'md:mt-16' : ''
                    }`}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      className="block rounded-[40px] overflow-hidden border border-white/15 mb-6"
                    >
                      <MediaFrame
                        src={SITE_MEDIA.projects[project.mediaKey]}
                        alt={`${project.name} — ${project.subtitle} architecture prototype`}
                        className="aspect-[4/4.2]"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </Link>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl font-medium text-white group-hover:text-[#88FF2A] transition-colors mb-1.5">
                          <Link to={`/projects/${project.slug}`}>{project.name}</Link>
                        </h3>
                        <p className="text-xs font-medium text-[#88FF2A] mb-2">
                          {project.classification}
                        </p>
                        <p className="text-sm text-white/60 leading-relaxed">
                          {project.subtitle}
                        </p>
                      </div>

                      <Link
                        to={`/projects/${project.slug}`}
                        aria-label={`View ${project.name} details`}
                        className="w-12 h-12 rounded-full border border-white/25 text-white group-hover:bg-[#88FF2A] group-hover:text-black group-hover:border-[#88FF2A] flex items-center justify-center shrink-0 transition-colors"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: TEAM / DISCIPLINES (Edigitaal .team-one 3-column inside #151414 rounded-[40px] with lime hover sweep) */}
      <section className="bg-[#0D0D0D] py-8">
        <div className="mx-3 sm:mx-6 lg:mx-14 rounded-[40px] bg-[#151414] border border-white/15 py-20 lg:py-24">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
            <SectionTitle
              eyebrow="Our Team"
              titlePrefix="Cross-Functional"
              titleAccent="Engineering Disciplines."
              align="center"
              className="mb-14"
            />

            {TEAM_MEMBERS.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {TEAM_MEMBERS.slice(0, 3).map((member) => (
                  <Link
                    key={member.slug}
                    to={`/team/${member.slug}`}
                    className="group bg-black hover:bg-[#88FF2A] border border-white/15 rounded-[40px] p-8 transition-colors duration-300 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-4 pb-8">
                      <div className="border-l-2 border-[#88FF2A] group-hover:border-black pl-4 transition-colors">
                        <h3 className="font-display text-2xl font-medium text-white group-hover:text-black transition-colors">
                          {member.name}
                        </h3>
                        <p className="text-sm text-white/60 group-hover:text-black/75 mt-1 transition-colors">
                          {member.role}
                        </p>
                      </div>
                      <span className="w-11 h-11 rounded-full border border-white/25 group-hover:border-black group-hover:bg-black group-hover:text-[#88FF2A] text-white flex items-center justify-center shrink-0 transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="text-sm text-white/60 group-hover:text-black/80 leading-relaxed transition-colors">
                      {member.bio}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {ENGINEERING_DISCIPLINES.slice(0, 3).map((discipline) => (
                  <Link
                    key={discipline.code}
                    to="/team"
                    className="group bg-black hover:bg-[#88FF2A] border border-white/15 rounded-[40px] p-7 sm:p-8 transition-colors duration-300 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-4 pb-8">
                      <div className="border-l-2 border-[#88FF2A] group-hover:border-black pl-4 transition-colors">
                        <h3 className="font-display text-xl sm:text-2xl font-medium text-white group-hover:text-black transition-colors">
                          {discipline.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/55 group-hover:text-black/75 mt-1 transition-colors">
                          Practice {discipline.code}
                        </p>
                      </div>
                      <span className="w-11 h-11 rounded-full border border-white/25 group-hover:border-black group-hover:bg-black group-hover:text-[#88FF2A] text-white flex items-center justify-center shrink-0 transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="bg-[#151414] group-hover:bg-black/10 rounded-[28px] p-6 border border-white/10 group-hover:border-black/15 transition-colors">
                      <p className="text-sm text-white/65 group-hover:text-black/85 leading-relaxed mb-4 transition-colors">
                        {discipline.description}
                      </p>
                      <span className="font-mono text-xs text-[#88FF2A] group-hover:text-black font-semibold">
                        Engineering Practice {discipline.code}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div className="mt-12 text-center">
              <ThemeButton label="Explore Full Team Structure" to="/team" variant="outline" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: WHY CHOOSE THE APPS VERTEX (Edigitaal .feature-one 8+4 top row & 4+4+4 bottom row bento) */}
      <section className="relative bg-[#0D0D0D] text-white py-20 lg:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden lg:block ed-stroke-title font-display text-[170px] font-bold uppercase tracking-[-0.04em] leading-none absolute top-14 right-6 opacity-35 pointer-events-none select-none"
        >
          Feature
        </div>

        <div className="relative max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionTitle
              eyebrow={`Why Choose ${BRAND.name}`}
              titlePrefix="Technology Partnerships"
              titleAccent="Built Around Your Business."
            />
            <ThemeButton label="Engagement Models" to="/pricing" variant="outline" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {/* Large 8-col Split Feature Card */}
            <div className="lg:col-span-8 bg-[#151414] border border-white/15 hover:border-[#88FF2A]/50 rounded-[40px] p-8 sm:p-11 grid grid-cols-1 md:grid-cols-12 gap-8 items-center transition-colors">
              <div className="md:col-span-7 space-y-4">
                <span className="font-mono text-xs text-[#88FF2A]">{WHY_CHOOSE_ITEMS[0].code}</span>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-white leading-tight">
                  {WHY_CHOOSE_ITEMS[0].title}
                </h3>
                <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                  {WHY_CHOOSE_ITEMS[0].description}
                </p>
              </div>
              <div className="md:col-span-5">
                <MediaFrame
                  src={SITE_MEDIA.aboutCollaboration}
                  alt="Software architects and product leads reviewing technical specifications"
                  className="rounded-[28px] aspect-[4/3] border border-white/15"
                />
              </div>
            </div>

            {/* 4-col Top-Right Feature Card */}
            <div className="lg:col-span-4 bg-[#151414] border border-white/15 hover:border-[#88FF2A]/50 rounded-[40px] p-8 sm:p-9 flex flex-col justify-between transition-colors">
              <div className="w-12 h-12 rounded-full bg-black border border-white/15 text-[#88FF2A] flex items-center justify-center mb-6">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-medium text-white mb-3">
                  {WHY_CHOOSE_ITEMS[1].title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {WHY_CHOOSE_ITEMS[1].description}
                </p>
              </div>
            </div>

            {/* Bottom 3 x 4-col Cards */}
            {WHY_CHOOSE_ITEMS.slice(2).map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.code}
                  className="lg:col-span-4 bg-[#151414] border border-white/15 hover:border-[#88FF2A]/50 rounded-[40px] p-8 sm:p-9 flex flex-col justify-between transition-colors"
                >
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-white max-w-[230px]">
                      {item.title}
                    </h3>
                    <span className="w-12 h-12 rounded-full bg-black border border-white/15 text-[#88FF2A] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: ENGINEERING PRINCIPLES (Edigitaal .award-one with 100x120 rounded-b #88FF2A tabs) */}
      <section className="relative bg-black text-white py-20 lg:py-28 border-t border-white/15 overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden 2xl:block ed-stroke-title ed-writing-vertical font-display text-[170px] font-bold uppercase tracking-[-0.04em] leading-none absolute top-24 -left-4 opacity-40 pointer-events-none select-none"
        >
          Standards
        </div>

        <div className="relative max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 lg:border-r lg:border-white/15 lg:pr-10 space-y-5 order-2 lg:order-1">
              {ENGINEERING_PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.number}
                    className="group bg-black border border-white/20 hover:border-[#88FF2A] rounded-[40px] px-7 sm:px-12 pb-9 pt-0 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-24 h-28 rounded-b-[50px] bg-[#88FF2A] text-black font-display text-3xl font-bold flex items-center justify-center tabular-nums">
                        {item.number}
                      </div>
                      <span className="mt-7 w-11 h-11 rounded-full bg-[#151414] border border-white/15 text-[#88FF2A] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-white mb-4">
                      {item.title}
                    </h3>
                    <div className="h-px bg-white/15 mb-4" />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <p className="text-sm text-white/60 leading-relaxed max-w-lg">
                        {item.description}
                      </p>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#88FF2A] shrink-0">
                        {item.pillar}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28 order-1 lg:order-2 space-y-6">
              <SectionTitle
                eyebrow="Engineering Standards"
                titlePrefix="Engineering Principles"
                titleAccent="& Standards."
              />
              <p className="text-base text-white/65 leading-relaxed">
                Every architecture review, sprint deliverable, and production release adheres to
                strict engineering standards built for resilience and long-term ownership.
              </p>

              <div className="py-4">
                <div className="font-display text-[clamp(3.2rem,6vw,5.4rem)] font-bold leading-none text-[#88FF2A]">
                  0→1
                </div>
                <p className="text-sm text-white/75 mt-2">
                  From Initial Discovery to Enterprise Production Systems
                </p>
              </div>

              <ThemeButton label="Discuss Your Architecture" to="/contact" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 & 12: WORKING PROCESS + ENGINEERING COMMITMENT (Edigitaal .multiple-section container) */}
      <section className="bg-[#0D0D0D] py-10">
        <div className="mx-3 sm:mx-6 lg:mx-14 rounded-[40px] bg-[#151414] border border-white/15 py-20 lg:py-28">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
            <SectionTitle
              eyebrow="Working Process"
              titlePrefix="Shaping Digital Products Through a"
              titleAccent="Proven Process."
              align="center"
              className="mb-16"
            />

            <div className="relative pt-4 pb-20 border-b border-white/15">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-4 left-0 right-0 h-px bg-white/20"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {PROCESS_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.step} className="relative pt-14 text-center">
                      <div
                        aria-hidden="true"
                        className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-px h-14 bg-white/20"
                      />
                      <span className="inline-block px-5 py-1.5 rounded-full bg-black border border-white/20 text-xs font-semibold text-[#88FF2A] mb-5 lg:-rotate-12">
                        {item.step}
                      </span>

                      <div className="bg-black border border-white/15 hover:border-[#88FF2A]/60 rounded-[30px] p-8 h-full transition-colors">
                        <span className="w-12 h-12 rounded-full bg-[#151414] border border-white/15 text-[#88FF2A] inline-flex items-center justify-center mb-5">
                          <Icon className="w-5 h-5" />
                        </span>
                        <h3 className="font-display text-xl font-medium text-white mb-3">
                          {item.title}
                        </h3>
                        <p className="text-sm text-white/60 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Commitments / Testimonials Split matching .testimonial-one */}
            <div className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 flex justify-center border border-white/15 rounded-[40px] bg-black/50 py-14 px-6">
                <div className="relative inline-flex items-center justify-center">
                  <div className="ed-highlight-arc" aria-hidden="true" />
                  <RotatingStamp
                    text="· Quality Engineering · Transparent Delivery "
                    size={236}
                    centerContent={
                      <span className="w-16 h-16 rounded-full bg-[#88FF2A] text-black flex items-center justify-center">
                        <Quote className="w-7 h-7" />
                      </span>
                    }
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <SectionTitle
                  eyebrow={
                    VERIFIED_TESTIMONIALS.length > 0 ? 'Testimonials' : 'Engineering Commitment'
                  }
                  titlePrefix={
                    VERIFIED_TESTIMONIALS.length > 0 ? 'What Clients' : 'Our Engineering'
                  }
                  titleAccent={VERIFIED_TESTIMONIALS.length > 0 ? 'Say About Us.' : 'Commitment.'}
                />

                {VERIFIED_TESTIMONIALS.length > 0 ? (
                  <div className="border-b border-white/15 pb-8">
                    <p className="font-display text-2xl sm:text-3xl font-light text-white leading-relaxed mb-6">
                      &ldquo;
                      {VERIFIED_TESTIMONIALS[commitmentIdx % VERIFIED_TESTIMONIALS.length].quote}
                      &rdquo;
                    </p>
                    <div className="text-sm font-semibold text-[#88FF2A]">
                      {VERIFIED_TESTIMONIALS[commitmentIdx % VERIFIED_TESTIMONIALS.length].authorName}
                    </div>
                    <div className="text-xs text-white/55">
                      {VERIFIED_TESTIMONIALS[commitmentIdx % VERIFIED_TESTIMONIALS.length].role} ·{' '}
                      {
                        VERIFIED_TESTIMONIALS[commitmentIdx % VERIFIED_TESTIMONIALS.length]
                          .organization
                      }
                    </div>
                  </div>
                ) : (
                  <div className="border-b border-white/15 pb-8">
                    <div className="flex items-center gap-3 text-[#88FF2A] mb-3">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="font-mono text-xs">{currentCommitment.code}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-light text-white leading-snug mb-3">
                      &ldquo;{currentCommitment.title}&rdquo;
                    </h3>
                    <p className="text-base text-white/65 leading-relaxed">
                      {currentCommitment.description}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <Link
                    to="/testimonials"
                    className="text-sm font-semibold text-[#88FF2A] hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>Explore Partner Commitments</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="Previous item"
                      onClick={() =>
                        setCommitmentIdx((prev) => (prev - 1 + totalSlides) % totalSlides)
                      }
                      className="w-11 h-11 rounded-full border border-white/25 text-white hover:bg-[#88FF2A] hover:text-black hover:border-[#88FF2A] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next item"
                      onClick={() => setCommitmentIdx((prev) => (prev + 1) % totalSlides)}
                      className="w-11 h-11 rounded-full border border-white/25 text-white hover:bg-[#88FF2A] hover:text-black hover:border-[#88FF2A] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: TECHNOLOGY ECOSYSTEM STRIP (Edigitaal .brand-section structural beat) */}
      <section
        aria-label="Core Platform Technologies"
        className="bg-[#0D0D0D] border-y border-white/15 py-10"
      >
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-6 sm:gap-10">
          {ECOSYSTEM_STACK.map((tech) => (
            <span
              key={tech}
              className="font-display text-base sm:text-xl font-semibold tracking-[0.14em] text-white/40 hover:text-[#88FF2A] transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* SECTION 14: INSIGHTS / LATEST NEWS (Edigitaal .news-one 3-column vertical divider layout) */}
      <section className="bg-[#0D0D0D] text-white py-20 lg:py-28">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionTitle
              eyebrow="Latest Insights"
              titlePrefix="Insights For Modern"
              titleAccent="Technology Leaders."
            />
            <ThemeButton label="View All Insights" to="/insights" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {INSIGHTS.slice(0, 3).map((article, idx) => (
              <article
                key={article.slug}
                className={`group flex flex-col justify-between ${
                  idx < 2 ? 'lg:border-r lg:border-white/15 lg:pr-8' : ''
                }`}
              >
                <div>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="block rounded-[40px] overflow-hidden border border-white/15 mb-6"
                  >
                    <MediaFrame
                      src={article.featuredImage || getInsightMedia(article.slug)}
                      alt={article.featuredImage?.alt || `${article.title} — ${article.category}`}
                      className={article.featuredImage ? 'aspect-[16/9]' : 'h-[320px] sm:h-[360px]'}
                      imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </Link>

                  <div className="flex items-center gap-2 text-xs font-medium text-white/60 mb-3">
                    <span className="text-[#88FF2A]">{article.category}</span>
                    <span>|</span>
                    <span>{article.publishedLabel}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-medium text-white group-hover:text-[#88FF2A] transition-colors mb-4 leading-snug">
                    <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                  </h3>
                </div>

                <Link
                  to={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#88FF2A] transition-colors pt-2"
                >
                  <ArrowRight className="w-4 h-4 text-[#88FF2A]" />
                  <span>Read More</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15: DIRECT ENGINEERING ANSWERS (AEO Visible Q&A matching Homepage FAQPage schema) */}
      <section
        aria-labelledby="home-direct-answers-heading"
        className="bg-black text-white py-20 lg:py-24 border-t border-white/15"
      >
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A] mb-3">
                Quick Overview
              </p>
              <h2
                id="home-direct-answers-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
              >
                Direct Answers About <span className="text-[#88FF2A]">{BRAND.name}.</span>
              </h2>
            </div>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#88FF2A] hover:underline"
            >
              <span>Explore Full Engineering FAQ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOME_DIRECT_ANSWERS.map((qa, idx) => (
              <article
                key={qa.id}
                className={`bg-[#151414] border border-white/15 rounded-[30px] p-7 sm:p-8 flex flex-col justify-between ${
                  idx === HOME_DIRECT_ANSWERS.length - 1 ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-white mb-3">
                    {qa.question}
                  </h3>
                  <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-5">
                    {qa.answer}
                  </p>
                </div>
                <div>
                  <Link
                    to={qa.linkTo}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#88FF2A] hover:underline"
                  >
                    <span>{qa.linkLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 16: FINAL CTA */}
      <FinalCtaBanner />
    </>
  );
}
