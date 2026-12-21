import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { useEffect, useState } from 'react';
import { getAnalyticsConsent, setAnalyticsConsent } from '../data/analytics';

const POLICY_SECTIONS = [
  {
    code: '01',
    title: 'Information We Collect',
    body: `When you submit a contact inquiry or Request for Proposal (RFP) through this website, ${BRAND.legalName} collects only the details you voluntarily provide—such as your name, work email address, organization name, role, and project scope notes.`,
  },
  {
    code: '02',
    title: 'How Information Is Used',
    body: 'Submitted inquiry details are used exclusively to evaluate technical requirements, respond to consultation requests, and coordinate engineering discussions. We do not sell or rent inquiry data to third-party brokers.',
  },
  {
    code: '03',
    title: 'Data Security & Retention',
    body: 'Access to internal lead and RFP records is restricted to authorized engineering and operations personnel. You may request review or removal of your submitted inquiry data by reaching out via our contact page.',
  },
  {
    code: '04',
    title: 'Optional Website Analytics',
    body: 'If analytics are configured and you explicitly allow them, privacy-conscious measurement may use aggregated page and interaction events. Form names, email addresses, project descriptions, and other inquiry content are not sent to analytics. You can decline or withdraw analytics consent in this policy section.',
  },
];

export function PrivacyPolicyPage() {
  const seo = STATIC_ROUTE_SEO['/privacy-policy'];
  const [analyticsConsent, setConsentState] = useState<'granted' | 'denied' | null>(null);

  useEffect(() => {
    setConsentState(getAnalyticsConsent());
  }, []);

  const changeAnalyticsConsent = (consent: 'granted' | 'denied') => {
    setAnalyticsConsent(consent);
    setConsentState(consent);
  };

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/privacy-policy" />

      <PageBanner
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${BRAND.legalName} collects, processes, and protects information submitted through our website and project inquiry workflows.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="bg-black text-white py-20 lg:py-28">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <div className="bg-[#151414] border border-white/15 rounded-[40px] p-8 sm:p-12 space-y-10">
            {POLICY_SECTIONS.map((item) => (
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
            <div className="pt-2 border-t border-white/10">
              <p className="text-sm text-white/65 mb-4">
                Analytics preference: {analyticsConsent === 'granted' ? 'Allowed' : analyticsConsent === 'denied' ? 'Declined' : 'Not selected'}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => changeAnalyticsConsent('granted')}
                  className="px-5 py-2.5 rounded-full bg-[#88FF2A] text-black text-xs font-semibold"
                >
                  Allow analytics
                </button>
                <button
                  type="button"
                  onClick={() => changeAnalyticsConsent('denied')}
                  className="px-5 py-2.5 rounded-full border border-white/20 text-white text-xs font-semibold hover:border-[#88FF2A]"
                >
                  Decline or withdraw
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
