
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SHOWCASE_PROJECTS } from '../data/projects';
import { SITE_MEDIA } from '../data/media';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { MediaFrame } from '../components/MediaFrame';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

const CATEGORIES = [
  'All',
  ...Array.from(new Set(SHOWCASE_PROJECTS.map((project) => project.category))),
];

export function ProjectsPage() {
  const seo = STATIC_ROUTE_SEO['/projects'];
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered =
    selectedCategory === 'All'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter(
          (project) => project.category === selectedCategory,
        );

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/projects" />

      <PageBanner
        eyebrow="Selected Work & Engineering Showcases"
        title="Software Projects & Engineering Solutions."
        description="Explore selected software project work alongside illustrative architecture prototypes. From business platforms and marketplaces to custom software systems, each showcase highlights practical engineering and product development."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
      />

      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-12 pb-6 border-b border-white/15">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-11 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#88FF2A] text-black'
                    : 'bg-[#151414] border border-white/15 text-white/80 hover:border-[#88FF2A]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {filtered.map((project) => {
              const isSelectedWork = project.projectType === 'selected-work';

              return (
                <article
                  key={project.slug}
                  className="group bg-[#151414] border border-white/15 hover:border-[#88FF2A]/60 rounded-[36px] overflow-hidden flex flex-col justify-between transition-colors"
                >
                  <div>
                    <Link to={`/projects/${project.slug}`} className="block overflow-hidden">
                      <MediaFrame
                        src={project.mediaKey ? SITE_MEDIA.projects[project.mediaKey] : ''}
                        alt={`${project.name} — ${project.subtitle} ${isSelectedWork ? 'project preview' : 'illustrative architecture preview'}`}
                        className="aspect-[16/10]"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </Link>

                    <div className="p-8">
                      <div className="text-xs font-medium text-[#88FF2A] mb-2">
                        {project.category} · {project.classification}
                      </div>

                      <h2 className="font-display text-2xl font-semibold text-white mb-1">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="hover:text-[#88FF2A] transition-colors"
                        >
                          {project.name}
                        </Link>
                      </h2>

                      <p className="text-sm font-medium text-white/80 mb-4">
                        {project.subtitle}
                      </p>

                      <p className="text-sm text-white/60 leading-relaxed mb-5">
                        {project.shortDescription}
                      </p>

                      <div className="text-xs text-white/45">
                        {project.technologies.join(' · ')}
                      </div>
                    </div>
                  </div>

                  <div className="px-8 pb-7 pt-4 border-t border-white/10">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#88FF2A] transition-colors"
                    >
                      <span>
                        {isSelectedWork ? 'View Project' : 'Inspect Architecture'}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-white/60 py-12">
              No projects found in this category.
            </p>
          )}

          <div className="mt-14 pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm text-white/65">
            <span>
              Interested in building a custom platform around your business requirements?
            </span>

            <div className="flex flex-wrap items-center gap-5">
              <Link to="/services" className="font-semibold text-[#88FF2A] hover:underline">
                Explore Engineering Services
              </Link>
              <Link to="/pricing" className="font-semibold text-white hover:text-[#88FF2A]">
                Engagement Models
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
