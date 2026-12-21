import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { trackAnalyticsEvent } from '../data/analytics';

interface ThemeButtonProps {
  label: string;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?: 'accent' | 'outline';
  className?: string;
}

/**
 * Recreates Edigitaal's signature `.theme-btn-main` 3-part morphing pill-arrow button:
 * [Left Circle Arrow (scales in on hover)] + [Pill Text (shifts right)] + [Right Circle Arrow (scales out on hover)]
 */
export function ThemeButton({
  label,
  to,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'accent',
  className = '',
}: ThemeButtonProps) {
  const isAccent = variant === 'accent';
  const circleClasses = isAccent
    ? 'bg-[#88FF2A] text-black'
    : 'bg-white text-black';
  const pillClasses = isAccent
    ? 'bg-[#88FF2A] text-black group-hover:bg-[#9bff4d]'
    : 'bg-white/10 text-white border border-white/25 group-hover:bg-white group-hover:text-black';

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`w-12 h-12 rounded-full inline-flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] scale-0 group-hover:scale-100 -mr-12 ${circleClasses}`}
      >
        <ArrowRight className="w-4 h-4" />
      </span>
      <span
        className={`min-h-12 min-w-0 px-5 sm:px-7 py-2 rounded-full inline-flex items-center justify-center text-center text-sm font-semibold leading-snug transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-12 ${pillClasses}`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`w-12 h-12 rounded-full inline-flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] scale-100 group-hover:scale-0 ${circleClasses}`}
      >
        <ArrowRight className="w-4 h-4" />
      </span>
    </>
  );

  const baseClass = `group inline-flex items-center max-w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#88FF2A] rounded-full pr-0 ${className}`;

  if (to) {
    return (
      <Link
        to={to}
        className={baseClass}
        onClick={() => trackAnalyticsEvent('cta_click', { cta_label: label, destination: to })}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClass} cursor-pointer disabled:opacity-60`}
    >
      {content}
    </button>
  );
}
