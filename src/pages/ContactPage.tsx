import { FormEvent, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Globe2, MessageSquareCode } from 'lucide-react';
import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SERVICES } from '../data/services';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { SectionTitle } from '../components/SectionTitle';
import { ThemeButton } from '../components/ThemeButton';
import { trackAnalyticsEvent } from '../data/analytics';

export function ContactPage() {
  const navigate = useNavigate();
  const seo = STATIC_ROUTE_SEO['/contact'];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);
  const formStarted = useRef(false);

  function markFormStarted() {
    if (!formStarted.current) {
      formStarted.current = true;
      trackAnalyticsEvent('contact_form_start');
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const formValues = new FormData(e.currentTarget as HTMLFormElement);
    const submittedName = String(formValues.get('name') || name).trim();
    const submittedEmail = String(formValues.get('email') || email).trim();
    trackAnalyticsEvent('contact_form_submit');
    setError(null);

    if (submittedName.length < 2) {
      trackAnalyticsEvent('contact_form_error', { error_type: 'name_validation' });
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submittedEmail)) {
      trackAnalyticsEvent('contact_form_error', { error_type: 'email_validation' });
      setError('Please enter a valid work email address.');
      return;
    }
    if (message.trim().length < 10) {
      trackAnalyticsEvent('contact_form_error', { error_type: 'message_validation' });
      setError('Please provide at least a brief description of your inquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: submittedName, email: submittedEmail, phone, company, service, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        trackAnalyticsEvent('contact_form_error', { error_type: 'server_response' });
        setError(data.error || 'Unable to submit your inquiry right now.');
        return;
      }
      setSuccessId(data.id);
      trackAnalyticsEvent('contact_form_success');
      navigate('/thank-you/contact', { state: { submitted: true, emailSent: data.emailSent, reference: data.id } });
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setService('');
      setMessage('');
    } catch {
      trackAnalyticsEvent('contact_form_error', { error_type: 'network' });
      setError('Network error while submitting your inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/contact" />

      <PageBanner
        eyebrow="Contact Engineering"
        title="Discuss Your Technical Goals With Our Team."
        description={`Reach out to ${BRAND.name} for custom software development, enterprise architecture consultation, or product engineering partnerships.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="bg-black text-white py-20 lg:py-28">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Engineering Context */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <SectionTitle
                eyebrow="Direct Inquiry"
                titlePrefix="Start a Technical"
                titleAccent="Conversation."
                className="mb-5"
              />
              <p className="text-base text-white/65 leading-relaxed">
                Share a brief overview of what you are building or modernizing. Inquiries go
                directly into our engineering review queue for architecture and scope assessment.
              </p>
              <div className="rounded-[24px] border border-[#88FF2A]/30 bg-[#151414] p-6 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A]">Official Email</p>
                <a href={`mailto:${BRAND.verifiedContact.email}`} className="text-base font-medium text-white hover:text-[#88FF2A] transition-colors">
                  {BRAND.verifiedContact.email}
                </a>
                <p className="text-xs text-white/55">For project inquiries, service questions, and business communication.</p>
              </div>
            </div>

            <div className="bg-[#151414] border border-white/15 rounded-[36px] p-8 space-y-5">
              <div className="w-12 h-12 rounded-full bg-black border border-white/15 text-[#88FF2A] flex items-center justify-center">
                <MessageSquareCode className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">
                Have a Defined Project Scope?
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Use our structured Request for Proposal workflow to specify capabilities, preferred
                engagement model, timeline, and technical context.
              </p>
              <div className="pt-1">
                <ThemeButton label="Open Project Intake" to="/start-a-project" />
              </div>
            </div>

            <div className="bg-[#0D0D0D] border border-white/15 rounded-[30px] p-7 space-y-4">
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-full bg-[#151414] border border-white/15 text-[#88FF2A] flex items-center justify-center shrink-0">
                  <Globe2 className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A] mb-1.5">
                    International Collaboration
                  </p>
                  <p className="text-sm text-white/75 font-medium leading-relaxed">
                    Remote software development for international businesses
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed pt-3 border-t border-white/10">
                Serving startup founders, SMBs, CTOs, CIOs, and product leaders. Explore{' '}
                <Link to="/pricing" className="text-[#88FF2A] hover:underline font-medium">
                  engagement models
                </Link>{' '}
                or{' '}
                <Link to="/services" className="text-[#88FF2A] hover:underline font-medium">
                  all 11 engineering services
                </Link>{' '}
                before reaching out.
              </p>
            </div>
          </div>

          {/* Right Column: Dark Edigitaal Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#151414] border border-white/15 rounded-[40px] p-7 sm:p-11">
              {successId ? (
                <div className="py-8 space-y-5" role="status">
                  <div className="w-14 h-14 rounded-full bg-[#88FF2A] text-black flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h2 className="font-display text-3xl font-semibold text-white">
                    Inquiry Received
                  </h2>
                  <p className="text-base text-white/70 leading-relaxed max-w-lg">
                    Thank you for contacting {BRAND.name}. Your inquiry has been logged for review
                    by our engineering leadership team.
                  </p>
                  <p className="inline-block px-4 py-2 rounded-full bg-black border border-white/15 text-xs font-mono text-[#88FF2A]">
                    Reference ID: {successId}
                  </p>
                  <div className="pt-3">
                    <ThemeButton
                      label="Send Another Message"
                      onClick={() => setSuccessId(null)}
                    />
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  onFocusCapture={markFormStarted}
                  className="space-y-6"
                  noValidate
                >
                  <div className="pb-4 border-b border-white/10">
                    <h2 className="font-display text-2xl font-semibold text-white">
                      Send Us a Message
                    </h2>
                    <p className="text-sm text-white/55 mt-1">
                      Required fields are marked with an asterisk (*).
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 rounded-2xl bg-red-950/60 border border-red-500/40 text-sm text-red-200"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#88FF2A] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#88FF2A] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company Name"
                        className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#88FF2A] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                      >
                        Area of Interest
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white focus:outline-none focus:border-[#88FF2A] transition-colors"
                      >
                        <option value="" className="bg-black text-white/70">
                          Select a capability (optional)
                        </option>
                        {SERVICES.map((item) => (
                          <option key={item.slug} value={item.title} className="bg-black text-white">
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5">Phone (Optional)</label>
                    <input id="contact-phone" name="phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+1 555 123 4567" className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#88FF2A] transition-colors" />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                    >
                      Project Overview or Question *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your product goals, current architecture, or engineering needs..."
                      className="w-full px-5 py-4 rounded-2xl bg-black border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#88FF2A] transition-colors"
                    />
                  </div>

                  <div className="pt-2">
                    <ThemeButton
                      type="submit"
                      disabled={submitting}
                      label={submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
