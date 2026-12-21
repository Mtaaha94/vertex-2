import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SHOWCASE_PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { INSIGHTS } from '../data/insights';
import { SITE_MEDIA } from '../data/media';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { MediaFrame } from '../components/MediaFrame';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = SHOWCASE_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const relatedServices = SERVICES.filter((s) => project.relatedServiceSlugs.includes(s.slug));
  const relatedInsights = INSIGHTS.filter((a) => project.relatedInsightSlugs.includes(a.slug));

  return (
    <>
      <SeoHead
        title={project.seoTitle}
        description={project.seoDescription}
        path={`/projects/${project.slug}`}
      />

      <PageBanner
        eyebrow={`${project.category} · ${project.classification}`}
        title={`${project.name}: ${project.subtitle}`}
        description={project.shortDescription}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: project.name },
        ]}
      />

      <section className="bg-black text-white py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8">
          <div className="mb-12 rounded-[40px] overflow-hidden border border-white/15">
            <MediaFrame
              src={SITE_MEDIA.projects[project.mediaKey]}
              alt={`${project.name} conceptual system interface and architecture visual`}
              loading="eager"
              priority
              className="aspect-[16/8]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A] mb-2">
                  {project.classification}
                </p>
                <h2 className="font-display text-3xl font-semibold text-white mb-4">
                  Architecture Overview
                </h2>
                <p className="text-base text-white/65 leading-relaxed">{project.overview}</p>
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold text-white mb-5">
                  Core System Modules
                </h3>
                <div className="space-y-4">
                  {project.systemModules.map((mod) => (
                    <div
                      key={mod.title}
                      className="bg-[#151414] border border-white/15 rounded-[28px] p-6 sm:p-7"
                    >
                      <h4 className="font-display text-lg font-semibold text-white mb-2">
                        {mod.title}
                      </h4>
                      <p className="text-sm text-white/60 leading-relaxed">{mod.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-[#151414] border border-white/15 rounded-[32px] p-7">
                <h3 className="font-display text-lg font-semibold text-white mb-4">
                  Architectural Goals
                </h3>
                <ul className="space-y-3">
                  {project.architecturalGoals.map((goal) => (
                    <li key={goal} className="flex items-start gap-2.5 text-sm text-white/70">
                      <CheckCircle2 className="w-4 h-4 text-[#88FF2A] mt-0.5 shrink-0" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0D0D0D] text-white border border-white/20 rounded-[32px] p-7">
                <h3 className="font-display text-lg font-semibold mb-4">Key Technical Decisions</h3>
                <ul className="space-y-3 mb-6">
                  {project.technicalDecisions.map((decision) => (
                    <li key={decision} className="text-sm text-white/65 leading-relaxed">
                      · {decision}
                    </li>
                  ))}
                </ul>
                <div className="pt-5 border-t border-white/15">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/45 mb-2">
                    Reference Stack
                  </p>
                  <p className="text-sm font-medium text-[#88FF2A]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Showcases</span>
                </Link>

                <Link
                  to="/start-a-project"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#88FF2A] hover:underline"
                >
                  <span>Build a Similar System</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Services & Technical Guides */}
      {(relatedServices.length > 0 || relatedInsights.length > 0) && (
        <section className="bg-[#0D0D0D] text-white py-16 lg:py-20">
          <div className="max-w-[1350px] mx-auto px-5 sm:px-8 space-y-12">
            {relatedServices.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-semibold text-white mb-6">
                  Underlying Engineering Capabilities
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedServices.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="bg-[#151414] border border-white/15 hover:border-[#88FF2A] rounded-[28px] p-6 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-xs text-[#88FF2A] font-medium block mb-2">
                          {service.category}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-white mb-2">
                          {service.title}
                        </h3>
                        <p className="text-sm text-white/60 leading-relaxed mb-4">
                          {service.summary}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                        <span>Explore {service.shortTitle}</span>
                        <ArrowRight className="w-4 h-4 text-[#88FF2A]" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedInsights.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-semibold text-white mb-6">
                  Related Architectural Guides
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {relatedInsights.map((article) => (
                    <Link
                      key={article.slug}
                      to={`/insights/${article.slug}`}
                      className="bg-[#151414] border border-white/15 hover:border-[#88FF2A] rounded-[28px] p-6 transition-colors"
                    >
                      <span className="text-xs text-[#88FF2A] font-medium block mb-1.5">
                        {article.category} · {article.readTime}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white mb-1.5">
                        {article.title}
                      </h3>
                      <p className="text-sm text-white/60 leading-relaxed">{article.excerpt}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <FinalCtaBanner />
    </>
  );
}
