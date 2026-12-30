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
  const isSelectedWork = project.projectType === 'selected-work';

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
              src={project.mediaKey ? SITE_MEDIA.projects[project.mediaKey] : ''}
              alt={`${project.name} project preview`}
              loading="eager"
              priority
              className="aspect-[16/8]"
            />
          </div>

          {isSelectedWork ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-8 space-y-12">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A] mb-2">
                    {project.classification}
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-white mb-4">
                    Project Overview
                  </h2>
                  <p className="text-base text-white/65 leading-relaxed">
                    {project.overview}
                  </p>
                </div>

                {project.problemStatement && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white mb-4">
                      Project Challenges
                    </h3>
                    <div className="bg-[#151414] border border-white/15 rounded-[28px] p-6 sm:p-8">
                      <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                        {project.problemStatement}
                      </p>
                    </div>
                  </div>
                )}

                {project.keyFeatures && project.keyFeatures.length > 0 && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white mb-6">
                      Key Features & Capabilities
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {project.keyFeatures.map((feature, index) => (
                        <div
                          key={feature}
                          className="bg-[#151414] border border-white/15 rounded-[24px] p-5 flex items-start gap-3"
                        >
                          <CheckCircle2 className="w-5 h-5 text-[#88FF2A] mt-0.5 shrink-0" />
                          <span className="text-sm text-white/70 leading-relaxed">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.workflow && project.workflow.length > 0 && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white mb-6">
                      How the Platform Works
                    </h3>
                    <div className="space-y-4">
                      {project.workflow.map((step, index) => (
                        <div
                          key={`${project.slug}-step-${index}`}
                          className="flex items-start gap-4 bg-[#151414] border border-white/15 rounded-[24px] p-5"
                        >
                          <span className="w-9 h-9 rounded-full bg-[#88FF2A]/10 border border-[#88FF2A]/30 text-[#88FF2A] flex items-center justify-center text-sm font-bold shrink-0">
                            {index + 1}
                          </span>
                          <p className="text-sm text-white/70 leading-relaxed pt-2">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.technologyStack && project.technologyStack.length > 0 && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white mb-6">
                      Technology Stack
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {project.technologyStack.map((group) => (
                        <div
                          key={group.category}
                          className="bg-[#151414] border border-white/15 rounded-[24px] p-6"
                        >
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#88FF2A] mb-3">
                            {group.category}
                          </h4>
                          <p className="text-sm text-white/70 leading-relaxed">
                            {group.items.join(' · ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {(!project.technologyStack || project.technologyStack.length === 0) &&
                  project.technologies.length > 0 && (
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white mb-5">
                        Technology Stack
                      </h3>
                      <div className="bg-[#151414] border border-white/15 rounded-[24px] p-6">
                        <p className="text-sm text-[#88FF2A] leading-relaxed">
                          {project.technologies.join(' · ')}
                        </p>
                      </div>
                    </div>
                  )}
              </div>

              <aside className="lg:col-span-4 space-y-6">
                <div className="bg-[#151414] border border-white/15 rounded-[32px] p-7">
                  <h3 className="font-display text-lg font-semibold text-white mb-5">
                    Project Information
                  </h3>

                  <div className="space-y-5">
                    {project.period && (
                      <div>
                        <p className="text-xs uppercase tracking-wider text-white/40 mb-1">
                          Period
                        </p>
                        <p className="text-sm text-white/80">{project.period}</p>
                      </div>
                    )}

                    {project.location && (
                      <div>
                        <p className="text-xs uppercase tracking-wider text-white/40 mb-1">
                          Location
                        </p>
                        <p className="text-sm text-white/80">{project.location}</p>
                      </div>
                    )}

                    {project.role && (
                      <div>
                        <p className="text-xs uppercase tracking-wider text-white/40 mb-1">
                          Role
                        </p>
                        <p className="text-sm text-white/80">{project.role}</p>
                      </div>
                    )}

                    {project.engagement && (
                      <div>
                        <p className="text-xs uppercase tracking-wider text-white/40 mb-1">
                          Engagement
                        </p>
                        <p className="text-sm text-white/80">{project.engagement}</p>
                      </div>
                    )}
                  </div>
                </div>

                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 bg-[#151414] border border-white/15 hover:border-[#88FF2A] rounded-[24px] p-5 transition-colors"
                  >
                    <span className="text-sm font-semibold text-white">
                      Visit Project Website
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-[#88FF2A] shrink-0" />
                  </a>
                )}

                <div className="flex flex-col gap-4 pt-2">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-white"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Projects</span>
                  </Link>

                  <Link
                    to="/start-a-project"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#88FF2A] hover:underline"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </aside>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A] mb-2">
                    {project.classification}
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-white mb-4">
                    Architecture Overview
                  </h2>
                  <p className="text-base text-white/65 leading-relaxed">
                    {project.overview}
                  </p>
                </div>

                {project.systemModules.length > 0 && (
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
                          <p className="text-sm text-white/60 leading-relaxed">
                            {mod.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <aside className="lg:col-span-5 space-y-6">
                {project.architecturalGoals.length > 0 && (
                  <div className="bg-[#151414] border border-white/15 rounded-[32px] p-7">
                    <h3 className="font-display text-lg font-semibold text-white mb-4">
                      Architectural Goals
                    </h3>
                    <ul className="space-y-3">
                      {project.architecturalGoals.map((goal) => (
                        <li
                          key={goal}
                          className="flex items-start gap-2.5 text-sm text-white/70"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#88FF2A] mt-0.5 shrink-0" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(project.technicalDecisions.length > 0 ||
                  project.technologies.length > 0) && (
                  <div className="bg-[#0D0D0D] text-white border border-white/20 rounded-[32px] p-7">
                    {project.technicalDecisions.length > 0 && (
                      <>
                        <h3 className="font-display text-lg font-semibold mb-4">
                          Key Technical Decisions
                        </h3>
                        <ul className="space-y-3 mb-6">
                          {project.technicalDecisions.map((decision) => (
                            <li
                              key={decision}
                              className="text-sm text-white/65 leading-relaxed"
                            >
                              · {decision}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    {project.technologies.length > 0 && (
                      <div className="pt-5 border-t border-white/15">
                        <p className="text-xs font-semibold uppercase tracking-wider text-white/45 mb-2">
                          Reference Stack
                        </p>
                        <p className="text-sm font-medium text-[#88FF2A]">
                          {project.technologies.join(' · ')}
                        </p>
                      </div>
                    )}
                  </div>
                )}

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
          )}
        </div>
      </section>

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
                      <p className="text-sm text-white/60 leading-relaxed">
                        {article.excerpt}
                      </p>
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