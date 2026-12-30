import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { BRAND } from '../config/brand';
import { SERVICES } from '../data/services';
import { SHOWCASE_PROJECTS } from '../data/projects';
import { INSIGHTS } from '../data/insights';
import { INDUSTRIES } from '../data/industries';
import { SOLUTIONS } from '../data/solutions';
import { TECHNOLOGIES_BY_DOMAIN } from '../data/services';

type DropdownKey = 'mega' | 'services' | 'technology' | 'industries' | 'solutions' | 'projects' | 'insights' | null;
type MegaCategory = 'services' | 'technology' | 'industries' | 'solutions';

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [megaCategory, setMegaCategory] = useState<MegaCategory>('services');
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileAccordion(null);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];
    const items = [
      ...SERVICES.map((s) => ({
        title: s.title,
        meta: `Service · ${s.category}`,
        to: `/services/${s.slug}`,
      })),
      ...SHOWCASE_PROJECTS.map((p) => ({
  title: `${p.name} — ${p.subtitle}`,
  meta: `${p.projectType === 'selected-work' ? 'Selected Project Work' : 'Illustrative Architecture Prototype'} · ${p.category}`,
  to: `/projects/${p.slug}`,
})),
      ...INSIGHTS.map((a) => ({
        title: a.title,
        meta: `Insight · ${a.category}`,
        to: `/insights/${a.slug}`,
      })),
    ];
    return items.filter(
      (item) => item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-black/95 backdrop-blur-md border-white/15'
            : 'bg-[#0D0D0D]/90 backdrop-blur-sm border-white/10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#88FF2A] rounded-sm"
            aria-label={`${BRAND.wordmark} Home`}
          >
            <span className="block h-10 w-[33px] shrink-0 overflow-hidden" aria-hidden="true">
              <img src="/Appvertex-240.png" alt="" width="120" height="40" className="block h-10 w-auto max-w-none" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight">{BRAND.wordmark}</span>
          </Link>

          {/* Zone 2: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary">
            <Link
              to="/"
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-2 ${
                isActive('/') ? 'text-[#88FF2A]' : 'text-white/85 hover:text-[#88FF2A]'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-2 ${
                isActive('/about') ? 'text-[#88FF2A]' : 'text-white/85 hover:text-[#88FF2A]'
              }`}
            >
              About
            </Link>

            {/* Four-Category Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('mega')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === 'mega' ? null : 'mega'))}
                aria-expanded={openDropdown === 'mega'}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-2 cursor-pointer ${
                  isActive('/services') || isActive('/technology') || isActive('/industries') || isActive('/solutions')
                    ? 'text-[#88FF2A]'
                    : 'text-white/85 hover:text-[#88FF2A]'
                }`}
              >
                <span>What We Do</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${openDropdown === 'mega' ? 'rotate-180' : ''}`}
                />
              </button>

              {openDropdown === 'mega' && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[780px]">
                  <div className="bg-[#151414] border border-white/15 rounded-[28px] shadow-2xl overflow-hidden grid grid-cols-[210px_1fr] min-h-[390px]">
                    <div className="bg-black/30 border-r border-white/10 p-3">
                      {([
                        ['services', 'Services', 'What we develop'],
                        ['technology', 'Technology', 'Verified capabilities'],
                        ['industries', 'Industries', 'Sector contexts'],
                        ['solutions', 'Solutions', 'Business systems'],
                      ] as const).map(([key, label, description]) => (
                        <button
                          key={key}
                          type="button"
                          onMouseEnter={() => setMegaCategory(key)}
                          onFocus={() => setMegaCategory(key)}
                          onClick={() => setMegaCategory(key)}
                          className={`w-full text-left rounded-2xl px-4 py-3 mb-1 transition-colors ${
                            megaCategory === key ? 'bg-[#88FF2A] text-black' : 'text-white/75 hover:bg-white/5'
                          }`}
                        >
                          <span className="block text-sm font-semibold">{label}</span>
                          <span className={`block text-xs mt-0.5 ${megaCategory === key ? 'text-black/65' : 'text-white/40'}`}>{description}</span>
                        </button>
                      ))}
                    </div>
                    <div className="p-6">
                      {megaCategory === 'services' && (
                        <>
                          <div className="flex justify-between pb-3 mb-3 border-b border-white/10"><div><span className="text-xs uppercase tracking-wider text-[#88FF2A]">Services</span><p className="text-sm text-white/50 mt-1">Full-lifecycle engineering delivery</p></div><Link to="/services" className="text-xs font-semibold text-[#88FF2A]">All Services <ArrowUpRight className="inline w-3 h-3" /></Link></div>
                          <div className="grid grid-cols-2 gap-x-5 gap-y-1">{SERVICES.map((service) => <Link key={service.slug} to={`/services/${service.slug}`} className="py-2 text-sm text-white/80 hover:text-[#88FF2A]">{service.title}</Link>)}</div>
                        </>
                      )}
                      {megaCategory === 'technology' && (
                        <>
                          <div className="flex justify-between pb-3 mb-3 border-b border-white/10"><div><span className="text-xs uppercase tracking-wider text-[#88FF2A]">Technology</span><p className="text-sm text-white/50 mt-1">Verified platforms and engineering frameworks</p></div><Link to="/technology" className="text-xs font-semibold text-[#88FF2A]">Overview <ArrowUpRight className="inline w-3 h-3" /></Link></div>
                          <div className="grid grid-cols-2 gap-x-5 gap-y-5">{TECHNOLOGIES_BY_DOMAIN.map((domain) => <div key={domain.id}><span className="text-xs text-white/40">{domain.label}</span><div className="mt-1 text-sm text-white/85">{domain.items.slice(0, 5).join(' · ')}</div></div>)}</div>
                        </>
                      )}
                      {megaCategory === 'industries' && (
                        <>
                          <div className="flex justify-between pb-3 mb-3 border-b border-white/10"><div><span className="text-xs uppercase tracking-wider text-[#88FF2A]">Industries</span><p className="text-sm text-white/50 mt-1">Sector workflows and capability contexts</p></div><Link to="/industries" className="text-xs font-semibold text-[#88FF2A]">Overview <ArrowUpRight className="inline w-3 h-3" /></Link></div>
                          <div className="grid grid-cols-2 gap-x-5 gap-y-1">{INDUSTRIES.map((industry) => industry.fullPage ? <Link key={industry.slug} to={`/industries/${industry.slug}`} className="py-2 text-sm text-white/80 hover:text-[#88FF2A]">{industry.title}</Link> : <span key={industry.slug} className="py-2 text-sm text-white/50">{industry.title}</span>)}</div>
                        </>
                      )}
                      {megaCategory === 'solutions' && (
                        <>
                          <div className="flex justify-between pb-3 mb-3 border-b border-white/10"><div><span className="text-xs uppercase tracking-wider text-[#88FF2A]">Solutions</span><p className="text-sm text-white/50 mt-1">Business systems and operational problems</p></div><Link to="/solutions" className="text-xs font-semibold text-[#88FF2A]">Overview <ArrowUpRight className="inline w-3 h-3" /></Link></div>
                          <div className="grid grid-cols-2 gap-x-5 gap-y-1">{SOLUTIONS.map((solution) => <Link key={solution.title} to="/solutions" className="py-2 text-sm text-white/80 hover:text-[#88FF2A]">{solution.title}</Link>)}</div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Projects Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('projects')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === 'projects' ? null : 'projects'))}
                aria-expanded={openDropdown === 'projects'}
                className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-2 cursor-pointer ${
                  isActive('/projects') ? 'text-[#88FF2A]' : 'text-white/85 hover:text-[#88FF2A]'
                }`}
              >
                <span>Projects</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'projects' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'projects' && (
                <div className="absolute left-0 top-full pt-3 w-[360px]">
                  <div className="bg-[#151414] border border-white/15 rounded-[28px] shadow-2xl p-6">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                        Architecture Showcases
                      </span>
                      <Link
                        to="/projects"
                        className="text-xs font-semibold text-[#88FF2A] hover:underline inline-flex items-center gap-1"
                      >
                        All Projects
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <div className="space-y-1.5">
                      {SHOWCASE_PROJECTS.map((project) => (
                        <Link
                          key={project.slug}
                          to={`/projects/${project.slug}`}
                          className="group block py-2 px-3 -mx-2 rounded-xl hover:bg-white/5 transition-colors"
                        >
                          <div className="text-sm font-medium text-white group-hover:text-[#88FF2A] transition-colors">
                            {project.name}
                          </div>
                          <div className="text-xs text-white/45">{project.subtitle}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/team"
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-2 ${
                isActive('/team') ? 'text-[#88FF2A]' : 'text-white/85 hover:text-[#88FF2A]'
              }`}
            >
              Team
            </Link>

            {/* Insights & Pages Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('insights')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === 'insights' ? null : 'insights'))}
                aria-expanded={openDropdown === 'insights'}
                className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-2 cursor-pointer ${
                  isActive('/insights') || isActive('/pricing') || isActive('/faq')
                    ? 'text-[#88FF2A]'
                    : 'text-white/85 hover:text-[#88FF2A]'
                }`}
              >
                <span>Insights</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'insights' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'insights' && (
                <div className="absolute right-0 top-full pt-3 w-[380px]">
                  <div className="bg-[#151414] border border-white/15 rounded-[28px] shadow-2xl p-6">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                        Technical Insights
                      </span>
                      <Link
                        to="/insights"
                        className="text-xs font-semibold text-[#88FF2A] hover:underline inline-flex items-center gap-1"
                      >
                        Blog Grid
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <div className="space-y-1.5">
                      {INSIGHTS.slice(0, 4).map((article) => (
                        <Link
                          key={article.slug}
                          to={`/insights/${article.slug}`}
                          className="group block py-2 px-3 -mx-2 rounded-xl hover:bg-white/5 transition-colors"
                        >
                          <div className="text-sm font-medium text-white group-hover:text-[#88FF2A] transition-colors">
                            {article.title}
                          </div>
                          <div className="text-xs text-white/45">
                            {article.category} · {article.readTime}
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="pt-3 mt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-white/65">
                      <Link to="/pricing" className="hover:text-[#88FF2A] transition-colors">
                        Engagement Models
                      </Link>
                      <Link to="/testimonials" className="hover:text-[#88FF2A] transition-colors">
                        Commitments
                      </Link>
                      <Link to="/faq" className="hover:text-[#88FF2A] transition-colors">
                        FAQ
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-2 ${
                isActive('/contact') ? 'text-[#88FF2A]' : 'text-white/85 hover:text-[#88FF2A]'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Zone 3: Search Trigger + Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site content"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-white hover:border-[#88FF2A] hover:text-[#88FF2A] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              to="/start-a-project"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#88FF2A] text-black text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-white transition-colors"
            >
              <span>Let&apos;s Talk</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 text-white hover:border-[#88FF2A] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0D0D0D] border-t border-white/15 max-h-[calc(100vh-5rem)] overflow-y-auto">
            <nav className="px-5 py-6 space-y-2" aria-label="Mobile Navigation">
              <Link
                to="/"
                className="block py-2.5 text-base font-medium text-white hover:text-[#88FF2A]"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block py-2.5 text-base font-medium text-white hover:text-[#88FF2A]"
              >
                About
              </Link>

              <div className="pt-2 pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A]">
                What We Do
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'services' ? null : 'services'))
                  }
                  aria-expanded={mobileAccordion === 'services'}
                  className="w-full flex items-center justify-between py-2.5 text-base font-medium text-white"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileAccordion === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'services' && (
                  <div className="pl-4 pb-2 space-y-1.5 border-l border-white/15 ml-1">
                    <Link
                      to="/services"
                      className="block py-1.5 text-sm font-semibold text-[#88FF2A]"
                    >
                      All Services
                    </Link>
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="block py-1.5 text-sm text-white/75 hover:text-white"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button type="button" onClick={() => setMobileAccordion((prev) => (prev === 'technology' ? null : 'technology'))} aria-expanded={mobileAccordion === 'technology'} className="w-full flex items-center justify-between py-2.5 text-base font-medium text-white">
                  <span>Technology</span><ChevronDown className={`w-4 h-4 transition-transform ${mobileAccordion === 'technology' ? 'rotate-180' : ''}`} />
                </button>
                {mobileAccordion === 'technology' && (
                  <div className="pl-4 pb-2 space-y-1.5 border-l border-white/15 ml-1">
                    <Link to="/technology" className="block py-1.5 text-sm font-semibold text-[#88FF2A]">Technology Overview</Link>
                    {TECHNOLOGIES_BY_DOMAIN.flatMap((domain) => domain.items.slice(0, 5)).filter((item, index, items) => items.indexOf(item) === index).map((item) => <span key={item} className="block py-1 text-sm text-white/75">{item}</span>)}
                  </div>
                )}
              </div>

              <div>
                <button type="button" onClick={() => setMobileAccordion((prev) => (prev === 'industries' ? null : 'industries'))} aria-expanded={mobileAccordion === 'industries'} className="w-full flex items-center justify-between py-2.5 text-base font-medium text-white">
                  <span>Industries</span><ChevronDown className={`w-4 h-4 transition-transform ${mobileAccordion === 'industries' ? 'rotate-180' : ''}`} />
                </button>
                {mobileAccordion === 'industries' && (
                  <div className="pl-4 pb-2 space-y-1.5 border-l border-white/15 ml-1">
                    <Link to="/industries" className="block py-1.5 text-sm font-semibold text-[#88FF2A]">Industries Overview</Link>
                    {INDUSTRIES.map((industry) => industry.fullPage ? <Link key={industry.slug} to={`/industries/${industry.slug}`} className="block py-1.5 text-sm text-white/75 hover:text-white">{industry.title}</Link> : <span key={industry.slug} className="block py-1.5 text-sm text-white/45">{industry.title}</span>)}
                  </div>
                )}
              </div>

              <div>
                <button type="button" onClick={() => setMobileAccordion((prev) => (prev === 'solutions' ? null : 'solutions'))} aria-expanded={mobileAccordion === 'solutions'} className="w-full flex items-center justify-between py-2.5 text-base font-medium text-white">
                  <span>Solutions</span><ChevronDown className={`w-4 h-4 transition-transform ${mobileAccordion === 'solutions' ? 'rotate-180' : ''}`} />
                </button>
                {mobileAccordion === 'solutions' && (
                  <div className="pl-4 pb-2 space-y-1.5 border-l border-white/15 ml-1">
                    <Link to="/solutions" className="block py-1.5 text-sm font-semibold text-[#88FF2A]">Solutions Overview</Link>
                    {SOLUTIONS.map((solution) => <Link key={solution.title} to="/solutions" className="block py-1.5 text-sm text-white/75 hover:text-white">{solution.title}</Link>)}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'projects' ? null : 'projects'))
                  }
                  aria-expanded={mobileAccordion === 'projects'}
                  className="w-full flex items-center justify-between py-2.5 text-base font-medium text-white"
                >
                  <span>Projects</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileAccordion === 'projects' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'projects' && (
                  <div className="pl-4 pb-2 space-y-1.5 border-l border-white/15 ml-1">
                    <Link
                      to="/projects"
                      className="block py-1.5 text-sm font-semibold text-[#88FF2A]"
                    >
                      All Projects
                    </Link>
                    {SHOWCASE_PROJECTS.map((project) => (
                      <Link
                        key={project.slug}
                        to={`/projects/${project.slug}`}
                        className="block py-1.5 text-sm text-white/75 hover:text-white"
                      >
                        {project.name} — {project.subtitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/team"
                className="block py-2.5 text-base font-medium text-white hover:text-[#88FF2A]"
              >
                Team
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'insights' ? null : 'insights'))
                  }
                  aria-expanded={mobileAccordion === 'insights'}
                  className="w-full flex items-center justify-between py-2.5 text-base font-medium text-white"
                >
                  <span>Insights &amp; Resources</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileAccordion === 'insights' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'insights' && (
                  <div className="pl-4 pb-2 space-y-1.5 border-l border-white/15 ml-1">
                    <Link
                      to="/insights"
                      className="block py-1.5 text-sm font-semibold text-[#88FF2A]"
                    >
                      Insights Blog
                    </Link>
                    <Link
                      to="/pricing"
                      className="block py-1.5 text-sm text-white/75 hover:text-white"
                    >
                      Engagement Models
                    </Link>
                    <Link
                      to="/testimonials"
                      className="block py-1.5 text-sm text-white/75 hover:text-white"
                    >
                      Partner Commitments
                    </Link>
                    <Link to="/faq" className="block py-1.5 text-sm text-white/75 hover:text-white">
                      FAQ
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/contact"
                className="block py-2.5 text-base font-medium text-white hover:text-[#88FF2A]"
              >
                Contact
              </Link>

              <div className="pt-4 border-t border-white/15 flex items-center gap-3">
                <Link
                  to="/start-a-project"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#88FF2A] text-black text-sm font-semibold"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSearchOpen(true);
                  }}
                  aria-label="Open search"
                  className="w-11 h-11 rounded-full border border-white/20 text-white flex items-center justify-center"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Edigitaal-style Search Popup Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-md flex items-start justify-center pt-24 px-5 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Search ${BRAND.name}`}
        >
          <div className="w-full max-w-2xl bg-[#151414] border border-white/20 rounded-[32px] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#88FF2A]">
                Search {BRAND.name}
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-10 h-10 rounded-full border border-white/15 text-white hover:border-[#88FF2A] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative">
              <Search className="w-5 h-5 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search services, showcases, or engineering articles..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[#88FF2A]"
              />
            </div>

            {searchTerm.trim() !== '' && (
              <div className="mt-5 max-h-72 overflow-y-auto divide-y divide-white/10">
                {searchResults.length === 0 ? (
                  <p className="py-4 text-sm text-white/55">
                    No matching services, showcases, or articles found.
                  </p>
                ) : (
                  searchResults.map((res) => (
                    <button
                      key={res.to}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchTerm('');
                        navigate(res.to);
                      }}
                      className="w-full text-left py-3 px-2 hover:bg-white/5 rounded-xl flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{res.title}</div>
                        <div className="text-xs text-white/50">{res.meta}</div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#88FF2A] shrink-0" />
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
