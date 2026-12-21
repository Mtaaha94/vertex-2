import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getAnalyticsConsent,
  initializeAnalytics,
  setAnalyticsConsent,
} from '../data/analytics';

export function AnalyticsConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getAnalyticsConsent();
    setVisible(consent === null);
    if (consent === 'granted') initializeAnalytics();
  }, []);

  if (!visible) return null;

  const choose = (consent: 'granted' | 'denied') => {
    setAnalyticsConsent(consent);
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-label="Analytics consent"
      className="fixed z-[70] left-4 right-4 bottom-4 sm:left-auto sm:right-6 sm:max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[28px] border border-white/15 bg-[#151414] shadow-2xl p-5 text-white"
    >
      <p className="text-sm font-semibold mb-2">Optional analytics</p>
      <p className="text-xs text-white/65 leading-relaxed">
        We can use privacy-conscious website analytics to understand aggregate page usage. Analytics
        is off unless you allow it.{' '}
        <Link to="/privacy-policy" className="text-[#88FF2A] hover:underline">
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => choose('denied')}
          className="flex-1 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold hover:border-[#88FF2A]"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => choose('granted')}
          className="flex-1 rounded-full bg-[#88FF2A] px-4 py-2.5 text-xs font-semibold text-black hover:bg-white"
        >
          Allow analytics
        </button>
      </div>
    </aside>
  );
}
