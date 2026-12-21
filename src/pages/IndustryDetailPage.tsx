import { useParams, Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { INDUSTRIES } from '../data/industries';
import { SERVICES } from '../data/services';
import { SHOWCASE_PROJECTS } from '../data/projects';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { NotFoundPage } from './NotFoundPage';

export function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = INDUSTRIES.find((item) => item.slug === slug && item.fullPage);
  if (!industry) return <NotFoundPage />;
  const relatedServices = SERVICES.filter((service) => industry.serviceSlugs.includes(service.slug));
  const relatedProjects = SHOWCASE_PROJECTS.filter((project) =>
    industry.projectSlugs?.includes(project.slug)
  );
  return (
    <>
      <SeoHead title={industry.seoTitle || `${industry.title} Software Development | The Apps Vertex`} description={industry.seoDescription || industry.summary} path={`/industries/${industry.slug}`} />
      <PageBanner eyebrow="Industry Capability" title={industry.h1Title || `${industry.title} Software & Systems.`} description={industry.summary} breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Industries', to: '/industries' }, { label: industry.title }]} />
      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8 space-y-8">
          {industry.directAnswer && (
            <div className="bg-[#151414] border border-[#88FF2A]/35 rounded-[36px] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A] mb-3">Direct Answer</p>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed">{industry.directAnswer}</p>
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#88FF2A] mb-3">Business Challenge</p>
              <h2 className="font-display text-3xl font-semibold mb-5">The Operational Problem</h2>
              <p className="text-base text-white/70 leading-relaxed">{industry.problem}</p>
            </div>
            <div className="lg:col-span-5 bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold mb-5">Common System Capabilities</h2>
              <ul className="space-y-3">{industry.capabilities.map((item) => <li key={item} className="flex gap-3 text-sm text-white/70"><CheckCircle2 className="w-4 h-4 text-[#88FF2A] mt-0.5 shrink-0" />{item}</li>)}</ul>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#0D0D0D] border border-white/15 rounded-[36px] p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold mb-5">Typical Integrations</h2>
              <div className="flex flex-wrap gap-3">{industry.integrations.map((item) => <span key={item} className="px-4 py-2 rounded-full border border-white/15 text-sm text-white/70">{item}</span>)}</div>
            </div>
            <div className="bg-[#0D0D0D] border border-white/15 rounded-[36px] p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold mb-5">Architecture & Security</h2>
              <ul className="space-y-3">{industry.considerations.map((item) => <li key={item} className="flex gap-3 text-sm text-white/70"><ShieldCheck className="w-4 h-4 text-[#88FF2A] mt-0.5 shrink-0" />{item}</li>)}</ul>
            </div>
          </div>
          {industry.workflows && (
            <div className="bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold mb-6">Common Industry Workflows</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {industry.workflows.map((workflow) => (
                  <div key={workflow} className="rounded-2xl border border-white/10 px-5 py-4 text-sm text-white/75">
                    {workflow}
                  </div>
                ))}
              </div>
            </div>
          )}
          {industry.technologies && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-[#0D0D0D] border border-white/15 rounded-[36px] p-8 sm:p-10">
                <h2 className="font-display text-2xl font-semibold mb-5">Relevant Technologies</h2>
                <div className="flex flex-wrap gap-3">
                  {industry.technologies.map((technology) => (
                    <span key={technology} className="px-4 py-2 rounded-full border border-white/15 text-sm text-white/75">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
              {industry.useCases && (
                <div className="lg:col-span-5 bg-[#0D0D0D] border border-white/15 rounded-[36px] p-8 sm:p-10">
                  <h2 className="font-display text-2xl font-semibold mb-5">Industry Use Cases</h2>
                  <ul className="space-y-3">
                    {industry.useCases.map((useCase) => (
                      <li key={useCase} className="flex gap-3 text-sm text-white/70">
                        <CheckCircle2 className="w-4 h-4 text-[#88FF2A] mt-0.5 shrink-0" />
                        {useCase}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          <div className="bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-10">
            <h2 className="font-display text-2xl font-semibold mb-6">Related Development Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{relatedServices.map((service) => <Link key={service.slug} to={`/services/${service.slug}`} className="group rounded-2xl border border-white/15 px-5 py-4 flex items-center justify-between hover:border-[#88FF2A]/60"><span className="text-sm font-medium group-hover:text-[#88FF2A]">{service.title}</span><ArrowUpRight className="w-4 h-4" /></Link>)}</div>
          </div>
          {relatedProjects.length > 0 && (
            <div className="bg-[#0D0D0D] border border-white/15 rounded-[36px] p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold mb-3">Illustrative Architecture Prototype</h2>
              <p className="text-sm text-white/55 leading-relaxed mb-6">These examples are conceptual architecture showcases, not verified client engagements or completed deployments.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedProjects.map((project) => (
                  <Link key={project.slug} to={`/projects/${project.slug}`} className="group rounded-2xl border border-white/15 px-5 py-5 hover:border-[#88FF2A]/60">
                    <span className="block text-xs text-[#88FF2A] mb-2">{project.classification}</span>
                    <span className="block font-display text-lg font-semibold group-hover:text-[#88FF2A]">{project.name} — {project.subtitle}</span>
                    <span className="block mt-2 text-sm text-white/55 leading-relaxed">{project.shortDescription}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
          {industry.faqs && industry.faqs.length > 0 && (
            <div className="bg-[#151414] border border-white/15 rounded-[36px] p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {industry.faqs.map((faq) => (
                  <article key={faq.question}>
                    <h3 className="font-display text-lg font-semibold text-white mb-2">{faq.question}</h3>
                    <p className="text-sm sm:text-base text-white/70 leading-relaxed">{faq.answer}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <FinalCtaBanner headingPrefix="Discuss Your" headingAccent={`${industry.title} Initiative.`} ctaTo={`/start-a-project?industry=${encodeURIComponent(industry.slug)}`} />
    </>
  );
}
