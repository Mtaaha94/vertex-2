import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { INSIGHTS } from '../data/insights';
import { getInsightMedia } from '../data/media';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { MediaFrame } from '../components/MediaFrame';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

const PAGE_SIZE = 4;

export function InsightsPage() {
  const seo = STATIC_ROUTE_SEO['/insights'];
  const categories = ['All', ...Array.from(new Set(INSIGHTS.map((a) => a.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INSIGHTS.filter((article) => {
      const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/insights" />

      <PageBanner
        eyebrow="Engineering Insights"
        title="Insights for Modern Technology Leaders."
        description="Architectural notes and practical perspectives on scalable web platforms, backend reliability, applied AI, and enterprise data engineering."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Insights' }]}
      />

      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          {/* Controls: Search & Categories */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-12 pb-6 border-b border-white/15">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setPage(1);
                  }}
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

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search articles..."
                aria-label="Search insights articles"
                className="w-full min-h-11 pl-11 pr-4 py-2.5 rounded-full bg-[#151414] border border-white/20 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#88FF2A]"
              />
            </div>
          </div>

          {paginated.length === 0 ? (
            <div className="bg-[#151414] border border-white/15 rounded-[36px] p-10 text-center">
              <p className="font-display text-lg font-semibold text-white mb-2">
                No matching articles found
              </p>
              <p className="text-sm text-white/60 mb-5">
                Try clearing your search query or selecting a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setPage(1);
                }}
                className="px-5 py-2.5 rounded-full bg-[#88FF2A] text-black text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {paginated.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-[#151414] border border-white/15 hover:border-[#88FF2A]/50 rounded-[36px] overflow-hidden flex flex-col justify-between transition-colors"
                >
                  <div>
                    <Link to={`/insights/${article.slug}`} className="block overflow-hidden">
                      <MediaFrame
                        src={article.featuredImage || getInsightMedia(article.slug)}
                        alt={article.featuredImage?.alt || `Engineering guide cover image for ${article.title}`}
                        className="aspect-[16/9]"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </Link>
                    <div className="p-8">
                      <div className="text-xs font-medium text-[#88FF2A] mb-2.5">
                        {article.category} · {article.publishedLabel} · {article.readTime}
                      </div>
                      <h2 className="font-display text-2xl font-semibold text-white mb-3">
                        <Link
                          to={`/insights/${article.slug}`}
                          className="hover:text-[#88FF2A] transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h2>
                      <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-8 pb-7 pt-4 border-t border-white/10">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#88FF2A] transition-colors"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  aria-current={pageNumber === currentPage ? 'page' : undefined}
                  className={`w-11 h-11 rounded-full text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                    pageNumber === currentPage
                      ? 'bg-[#88FF2A] text-black'
                      : 'bg-[#151414] border border-white/15 text-white hover:border-[#88FF2A]'
                  }`}
                >
                  {pageNumber}
                </button>
              ))}
            </div>
          )}

          <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-white/65">
            <p>
              Applying these architectural patterns to an upcoming product roadmap or system
              modernization?
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/services" className="font-semibold text-[#88FF2A] hover:underline">
                Explore All 11 Services
              </Link>
              <Link to="/pricing" className="font-semibold text-white hover:text-[#88FF2A]">
                View Engagement Models
              </Link>
              <Link to="/projects" className="font-semibold text-white hover:text-[#88FF2A]">
                Inspect Architecture Prototypes
              </Link>
              <Link to="/start-a-project" className="font-semibold text-white hover:text-[#88FF2A]">
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
