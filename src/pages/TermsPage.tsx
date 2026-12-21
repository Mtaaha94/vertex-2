import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

const TERMS_SECTIONS = [
  {
    code: '01',
    title: 'Informational Purpose & Conceptual Showcases',
    body: `Materials published on the ${BRAND.legalName} website—including technical articles and illustrative architecture prototypes—are provided for informational evaluation. Conceptual showcases are explicitly labeled as illustrative prototypes and do not constitute client endorsements or guaranteed outcomes.`,
  },
  {
    code: '02',
    title: 'Project Inquiries & Proposals',
    body: 'Submitting a contact form or project brief initiates a discovery conversation and does not establish a binding statement of work or master services agreement. Formal delivery terms, intellectual property assignment, and milestone schedules are governed by mutually executed contracts.',
  },
  {
    code: '03',
    title: 'Intellectual Property',
    body: `All website copy, architectural diagrams, and design materials published on this site remain the property of ${BRAND.legalName} unless explicitly stated otherwise.`,
  },
];

export function TermsPage() {
  const seo = STATIC_ROUTE_SEO['/terms-and-conditions'];

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/terms-and-conditions" />

      <PageBanner
        eyebrow="Legal"
        title="Terms and Conditions"
        description={`Terms governing informational use of the ${BRAND.legalName} website and inquiry services.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Terms and Conditions' }]}
      />

      <section className="bg-black text-white py-20 lg:py-28">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <div className="bg-[#151414] border border-white/15 rounded-[40px] p-8 sm:p-12 space-y-10">
            {TERMS_SECTIONS.map((item) => (
              <div
                key={item.code}
                className="space-y-3 pb-8 border-b border-white/10 last:border-b-0 last:pb-0"
              >
                <span className="font-mono text-xs font-semibold text-[#88FF2A] block">
                  SECTION {item.code}
                </span>
                <h2 className="font-display text-2xl font-semibold text-white">{item.title}</h2>
                <p className="text-base text-white/65 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
