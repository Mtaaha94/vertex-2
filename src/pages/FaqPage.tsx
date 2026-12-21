import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { FAQ_ITEMS } from '../data/faqPricing';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

export function FaqPage() {
  const seo = STATIC_ROUTE_SEO['/faq'];
  const categories = ['All', ...Array.from(new Set(FAQ_ITEMS.map((item) => item.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(FAQ_ITEMS.map((item) => item.id))
  );

  const visibleItems =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/faq" />

      <PageBanner
        eyebrow="Engineering FAQ"
        title="Answers to Common Questions About Working With Us."
        description={`Clear guidance on software architecture, timelines, security, engagement models, and how ${BRAND.name} collaborates with global teams.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
      />

      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-white/15">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-11 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#88FF2A] text-black'
                    : 'bg-[#151414] border border-white/15 text-white/80 hover:border-[#88FF2A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visibleItems.map((item) => {
              const isOpen = openIds.has(item.id);
              const triggerId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div
                  key={item.id}
                  className={`rounded-[28px] border transition-colors ${
                    isOpen
                      ? 'bg-[#151414] border-[#88FF2A]/50'
                      : 'bg-[#0D0D0D] border-white/15'
                  }`}
                >
                  <h2>
                    <button
                      id={triggerId}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full flex items-start justify-between gap-4 text-left p-6 sm:p-7 cursor-pointer"
                    >
                      <div>
                        <span className="text-xs font-medium text-[#88FF2A] block mb-1.5">
                          {item.category}
                        </span>
                        <span className="font-display text-lg sm:text-xl font-semibold text-white">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-5 h-5 shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#88FF2A]' : 'text-white/50'
                        }`}
                      />
                    </button>
                  </h2>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="px-6 sm:px-7 pb-6 sm:pb-7 text-sm sm:text-base text-white/70 leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-12 bg-[#151414] border border-white/15 rounded-[28px] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white mb-1">
                Explore Detailed Capabilities &amp; Scoping
              </h2>
              <p className="text-sm text-white/60">
                Review our engineering services, engagement models, or submit your project brief.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <Link to="/services" className="text-[#88FF2A] hover:underline">
                Services
              </Link>
              <Link to="/pricing" className="text-white hover:text-[#88FF2A]">
                Engagement Models
              </Link>
              <Link to="/projects" className="text-white hover:text-[#88FF2A]">
                Prototypes
              </Link>
              <Link to="/contact" className="text-white hover:text-[#88FF2A]">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
