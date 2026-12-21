import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

interface BookingConfig {
  contactBookingUrl: string;
  contactBookingEmbedUrl: string;
  rfpBookingUrl: string;
}

interface SubmissionState {
  submitted?: boolean;
  emailSent?: boolean;
  reference?: string;
}

export function FormThankYouPage({ kind }: { kind: 'contact' | 'rfp' }) {
  const { state } = useLocation();
  const submission = (state || {}) as SubmissionState;
  const [booking, setBooking] = useState<BookingConfig | null>(null);
  const isContact = kind === 'contact';

  useEffect(() => {
    fetch('/api/booking-config')
      .then((response) => response.ok ? response.json() : null)
      .then((config) => setBooking(config))
      .catch(() => setBooking(null));
  }, []);

  const embedUrl = booking?.contactBookingEmbedUrl || booking?.contactBookingUrl;
  const validEmbed = embedUrl?.startsWith('https://calendar.google.com/');
  const rfpUrl = booking?.rfpBookingUrl;
  const validRfpUrl = rfpUrl?.startsWith('https://calendar.google.com/');

  return (
    <>
      <SeoHead
        title={`${isContact ? 'Contact' : 'Project Brief'} Submitted | The Apps Vertex`}
        description="Submission confirmation and optional meeting booking."
        path={isContact ? '/thank-you/contact' : '/thank-you/rfp'}
        noindex
      />
      <section className="min-h-[70vh] bg-black px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[960px] space-y-8">
          <div className="rounded-[36px] border border-white/15 bg-[#151414] p-7 sm:p-12">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#88FF2A] text-black">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h1 className="font-display text-3xl font-semibold sm:text-4xl">
              {submission.submitted ? 'Submission received' : 'Contact The Apps Vertex'}
            </h1>
            <p className="mt-4 text-base text-white/70">
              {submission.emailSent
                ? "Thank you for submitting. We've sent a confirmation to your email."
                : submission.submitted
                  ? 'Your submission was saved. We could not confirm the email delivery; our team will follow up.'
                  : 'Submit a form to receive a confirmation and choose a meeting time.'}
            </p>
            {submission.reference && <p className="mt-5 text-sm font-mono text-[#88FF2A]">Reference: {submission.reference}</p>}
          </div>

          {isContact ? (
            <div className="rounded-[36px] border border-white/15 bg-[#151414] p-5 sm:p-8">
              <h2 className="font-display text-2xl font-semibold">Book a call</h2>
              <p className="mt-2 mb-6 text-sm text-white/65">Choose any available time directly below.</p>
              {validEmbed ? (
                <iframe
                  title="Contact call booking calendar"
                  src={embedUrl}
                  className="w-full min-h-[680px] rounded-2xl border-0 bg-white"
                  loading="lazy"
                />
              ) : (
                <p className="text-sm text-white/65">The booking calendar will appear after its Google Calendar link is configured.</p>
              )}
            </div>
          ) : (
            <div className="rounded-[36px] border border-white/15 bg-[#151414] p-7 sm:p-9">
              <h2 className="font-display text-2xl font-semibold">Want to speak sooner?</h2>
              <p className="mt-2 mb-6 text-sm text-white/65">A discovery call is optional while we review your requirements.</p>
              {validRfpUrl ? (
                <a href={rfpUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#88FF2A] px-6 py-3 text-sm font-semibold text-black hover:bg-white">
                  Book a discovery call (optional) <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : <p className="text-sm text-white/65">The optional booking link will appear after setup.</p>}
            </div>
          )}
          <Link to="/" className="inline-block text-sm font-semibold text-[#88FF2A] hover:underline">Return home</Link>
        </div>
      </section>
    </>
  );
}
