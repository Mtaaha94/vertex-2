import { FormEvent, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Paperclip, X } from 'lucide-react';
import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SERVICES } from '../data/services';
import { ENGAGEMENT_MODELS } from '../data/faqPricing';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { ThemeButton } from '../components/ThemeButton';
import { trackAnalyticsEvent } from '../data/analytics';

const TIMELINE_OPTIONS = [
  'Immediate (Within 2–4 weeks)',
  '1–3 Months',
  '3–6 Months',
  'Exploratory / Discovery Phase',
];

const BUDGET_RANGES = [
  'Discovery Workshop',
  '$25k – $50k',
  '$50k – $100k',
  '$100k – $250k',
  '$250k+ Enterprise Program',
];

const MAX_ATTACHMENT_BYTES = 50 * 1024 * 1024;
const ATTACHMENT_TYPES = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.rtf,.png,.jpg,.jpeg,.webp';

export function StartProjectPage() {
  const navigate = useNavigate();
  const seo = STATIC_ROUTE_SEO['/start-a-project'];
  const [searchParams] = useSearchParams();
  const initialModel = searchParams.get('model') || ENGAGEMENT_MODELS[0].title;
  const serviceParam = searchParams.get('service') || '';
  const matchedService = SERVICES.find(
    (s) => s.slug === serviceParam || s.title.toLowerCase() === serviceParam.toLowerCase()
  );

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    matchedService ? [matchedService.title] : []
  );
  const [engagementModel, setEngagementModel] = useState(initialModel);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[1]);
  const [projectDeadline, setProjectDeadline] = useState('');
  const [summary, setSummary] = useState('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const attachmentInput = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ id: string; referenceCode: string } | null>(
    null
  );
  const formStarted = useRef(false);

  function markFormStarted() {
    if (!formStarted.current) {
      formStarted.current = true;
      trackAnalyticsEvent('rfp_form_start');
    }
  }

  function toggleService(title: string) {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  }

  function chooseAttachment(file: File | undefined) {
    if (!file) return;
    const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    if (!ATTACHMENT_TYPES.split(',').includes(extension)) {
      setAttachment(null);
      setError('Use a PDF, Word, Excel, PowerPoint, text, or image file.');
      if (attachmentInput.current) attachmentInput.current.value = '';
      return;
    }
    if (file.size > MAX_ATTACHMENT_BYTES) {
      setAttachment(null);
      setError('The attachment must be 50 MB or smaller.');
      if (attachmentInput.current) attachmentInput.current.value = '';
      return;
    }
    setAttachment(file);
    setError(null);
  }

  function handleNextStep() {
    setError(null);
    if (step === 1 && selectedServices.length === 0) {
      setError('Please select at least one engineering capability to continue.');
      return;
    }
    if (step === 2 && summary.trim().length < 15) {
      setError('Please provide a brief project summary (at least 15 characters).');
      return;
    }
    setStep((prev) => (prev === 1 ? 2 : 3));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const formValues = new FormData(e.currentTarget as HTMLFormElement);
    const submittedName = String(formValues.get('name') || name).trim();
    const submittedEmail = String(formValues.get('email') || email).trim();
    trackAnalyticsEvent('rfp_form_submit');
    setError(null);

    if (submittedName.length < 2) {
      trackAnalyticsEvent('rfp_form_error', { error_type: 'name_validation' });
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submittedEmail)) {
      trackAnalyticsEvent('rfp_form_error', { error_type: 'email_validation' });
      setError('Please enter a valid work email address.');
      return;
    }
    if (attachment && attachment.size > MAX_ATTACHMENT_BYTES) {
      setError('The attachment must be 50 MB or smaller.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: submittedName, email: submittedEmail, phone, company, role, services: selectedServices,
        engagementModel, budgetRange, timeline, projectDeadline, summary,
      };
      const formData = new FormData();
      if (attachment) {
        for (const [key, value] of Object.entries(payload)) {
          formData.append(key, Array.isArray(value) ? JSON.stringify(value) : value);
        }
        formData.append('attachment', attachment);
      }
      const res = await fetch('/api/rfp', {
        method: 'POST',
        headers: attachment ? undefined : { 'Content-Type': 'application/json' },
        body: attachment ? formData : JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        trackAnalyticsEvent('rfp_form_error', { error_type: 'server_response' });
        setError(data.error || 'Unable to submit project brief.');
        return;
      }
      setConfirmation({ id: data.id, referenceCode: data.referenceCode });
      trackAnalyticsEvent('rfp_form_success');
      navigate('/thank-you/rfp', { state: { submitted: true, emailSent: data.emailSent, reference: data.referenceCode } });
    } catch {
      trackAnalyticsEvent('rfp_form_error', { error_type: 'network' });
      setError('Network error while submitting your project brief. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/start-a-project" />

      <PageBanner
        eyebrow="Request for Proposal"
        title={`Start Your Project With ${BRAND.name}.`}
        description="Complete this three-step engineering intake so our solution architects can review your goals, technical context, and preferred engagement structure. The process supports distributed collaboration with international clients."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Start a Project' }]}
      />

      <section className="bg-black text-white py-20 lg:py-28">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          {confirmation ? (
            <div className="bg-[#151414] border border-white/15 rounded-[40px] p-8 sm:p-12 space-y-6">
              <div className="w-14 h-14 rounded-full bg-[#88FF2A] text-black flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <p className="inline-block px-4 py-1.5 rounded-full bg-black border border-white/15 text-xs font-mono font-semibold text-[#88FF2A]">
                {confirmation.referenceCode}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                Project Brief Submitted
              </h2>
              <p className="text-base text-white/70 leading-relaxed max-w-xl">
                Thank you for sharing your requirements with {BRAND.name}. Your brief is recorded in
                our project intake queue for architecture review.
              </p>
              <div className="pt-2">
                <ThemeButton
                  label="Submit Another Brief"
                  onClick={() => {
                    setConfirmation(null);
                    setStep(1);
                    setSelectedServices([]);
                    setSummary('');
                    setProjectDeadline('');
                    setPhone('');
                    setAttachment(null);
                    if (attachmentInput.current) attachmentInput.current.value = '';
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="bg-[#151414] border border-white/15 rounded-[40px] p-7 sm:p-11">
              {/* Step Indicator */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-8 mb-8 border-b border-white/15">
                {[
                  { num: 1, label: 'Capabilities & Model' },
                  { num: 2, label: 'Scope & Timeline' },
                  { num: 3, label: 'Contact & Review' },
                ].map((s) => (
                  <div
                    key={s.num}
                    className={`p-4 rounded-[22px] border transition-colors ${
                      step === s.num
                        ? 'bg-[#88FF2A] text-black border-[#88FF2A]'
                        : step > s.num
                          ? 'bg-black text-white border-[#88FF2A]/50'
                          : 'bg-[#0D0D0D] text-white/50 border-white/15'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs block mb-1 ${
                        step === s.num ? 'text-black/70' : step > s.num ? 'text-[#88FF2A]' : 'text-white/40'
                      }`}
                    >
                      STEP 0{s.num}
                    </span>
                    <span className="text-sm font-semibold">{s.label}</span>
                  </div>
                ))}
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 p-4 rounded-2xl bg-red-950/60 border border-red-500/40 text-sm text-red-200"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                onFocusCapture={markFormStarted}
                noValidate
              >
                {step === 1 && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-white mb-2">
                        Which engineering services do you need? *
                      </h2>
                      <p className="text-sm text-white/60 mb-6">
                        Select all capabilities relevant to your product or platform initiative.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {SERVICES.map((service) => {
                          const active = selectedServices.includes(service.title);
                          return (
                            <button
                              key={service.slug}
                              type="button"
                              onClick={() => toggleService(service.title)}
                              className={`text-left p-5 rounded-[24px] border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#88FF2A] text-black border-[#88FF2A]'
                                  : 'bg-black text-white border-white/15 hover:border-[#88FF2A]/60'
                              }`}
                            >
                              <div className="text-sm font-semibold">{service.title}</div>
                              <div
                                className={`text-xs mt-1 ${
                                  active ? 'text-black/75 font-medium' : 'text-white/50'
                                }`}
                              >
                                {service.category}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="rfp-engagement"
                        className="block font-display text-lg font-semibold text-white mb-3"
                      >
                        Preferred Engagement Model
                      </label>
                      <select
                        id="rfp-engagement"
                        value={engagementModel}
                        onChange={(e) => setEngagementModel(e.target.value)}
                        className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white focus:outline-none focus:border-[#88FF2A] transition-colors"
                      >
                        {ENGAGEMENT_MODELS.map((model) => (
                          <option key={model.id} value={model.title} className="bg-black text-white">
                            {model.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex justify-end pt-4">
                      <ThemeButton
                        label="Continue to Scope & Timeline"
                        onClick={handleNextStep}
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="rfp-timeline"
                          className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                        >
                          Target Kickoff Window
                        </label>
                        <select
                          id="rfp-timeline"
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white focus:outline-none focus:border-[#88FF2A] transition-colors"
                        >
                          {TIMELINE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-black text-white">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="rfp-budget"
                          className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                        >
                          Estimated Budget Range
                        </label>
                        <select
                          id="rfp-budget"
                          value={budgetRange}
                          onChange={(e) => setBudgetRange(e.target.value)}
                          className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white focus:outline-none focus:border-[#88FF2A] transition-colors"
                        >
                          {BUDGET_RANGES.map((opt) => (
                            <option key={opt} value={opt} className="bg-black text-white">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="rfp-deadline" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5">Project Deadline (Optional)</label>
                      <input id="rfp-deadline" type="date" value={projectDeadline} onChange={(event) => setProjectDeadline(event.target.value)} className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white focus:outline-none focus:border-[#88FF2A] transition-colors" />
                    </div>

                    <div>
                      <label
                        htmlFor="rfp-summary"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                      >
                        Technical Scope &amp; Business Objectives *
                      </label>
                      <textarea
                        id="rfp-summary"
                        rows={6}
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        placeholder="Describe your product vision, core workflows, integrations, or legacy challenges..."
                        className="w-full px-5 py-4 rounded-2xl bg-black border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#88FF2A] transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="rfp-attachment" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5">
                        Project Document (Optional)
                      </label>
                      <input
                        ref={attachmentInput}
                        id="rfp-attachment"
                        type="file"
                        accept={ATTACHMENT_TYPES}
                        onChange={(event) => chooseAttachment(event.target.files?.[0])}
                        className="sr-only peer"
                      />
                      <label htmlFor="rfp-attachment" className="inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-white/20 bg-black px-5 py-3 text-sm font-semibold text-white hover:border-[#88FF2A] peer-focus-visible:border-[#88FF2A] peer-focus-visible:ring-2 peer-focus-visible:ring-[#88FF2A]">
                        <Paperclip className="h-5 w-5 text-[#88FF2A]" aria-hidden="true" />
                        <span>{attachment ? 'Change Attachment' : 'Attach Document'}</span>
                      </label>
                      <p className="mt-2 text-xs text-white/55">PDF, Word, Excel, PowerPoint, text, or image. Maximum 50 MB.</p>
                      {attachment && (
                        <div className="mt-3 flex max-w-full items-center gap-3 rounded-2xl border border-white/15 bg-black px-4 py-3 text-sm">
                          <Paperclip className="h-4 w-4 shrink-0 text-[#88FF2A]" aria-hidden="true" />
                          <span className="min-w-0 flex-1 truncate" title={attachment.name}>{attachment.name} ({(attachment.size / 1024 / 1024).toFixed(1)} MB)</span>
                          <button type="button" aria-label="Remove attachment" onClick={() => { setAttachment(null); if (attachmentInput.current) attachmentInput.current.value = ''; }} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/10">
                            <X className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/20 text-sm font-semibold text-white hover:border-[#88FF2A] hover:text-[#88FF2A] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <ThemeButton
                        label="Continue to Contact Details"
                        onClick={handleNextStep}
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="rfp-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="rfp-name"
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
                          htmlFor="rfp-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                        >
                          Work Email *
                        </label>
                        <input
                          id="rfp-email"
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

                    <div>
                      <label htmlFor="rfp-phone" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5">Phone (Optional)</label>
                      <input id="rfp-phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+1 555 123 4567" className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#88FF2A] transition-colors" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="rfp-company"
                          className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="rfp-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Organization Name"
                          className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#88FF2A] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rfp-role"
                          className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2.5"
                        >
                          Your Role (e.g., CTO, Founder, PM)
                        </label>
                        <input
                          id="rfp-role"
                          type="text"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="VP of Engineering"
                          className="w-full px-5 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#88FF2A] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Brief Review Summary */}
                    <div className="bg-black border border-white/15 rounded-[28px] p-6 space-y-2.5 text-sm">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88FF2A]">
                        Brief Summary
                      </p>
                      <p className="text-white/85">
                        <strong className="text-white">Services:</strong>{' '}
                        {selectedServices.join(', ')}
                      </p>
                      {attachment && <p className="text-white/75"><strong className="text-white">Attachment:</strong> {attachment.name}</p>}
                      {projectDeadline && <p className="text-white/75"><strong className="text-white">Project deadline:</strong> {projectDeadline}</p>}
                      <p className="text-white/75">
                        <strong className="text-white">Model:</strong> {engagementModel} ·{' '}
                        <strong className="text-white">Timeline:</strong> {timeline} ·{' '}
                        <strong className="text-white">Budget:</strong> {budgetRange}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/20 text-sm font-semibold text-white hover:border-[#88FF2A] hover:text-[#88FF2A] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <ThemeButton
                        type="submit"
                        disabled={submitting}
                        label={submitting ? 'Submitting Brief...' : 'Submit Project Brief'}
                      />
                    </div>
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
