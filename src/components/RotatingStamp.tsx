import { ReactNode } from 'react';

interface RotatingStampProps {
  text: string;
  centerContent: ReactNode;
  size?: number;
  className?: string;
}

/**
 * Recreates Edigitaal's signature rotating circular SVG text ring
 * (used in the About section and Testimonial/Commitment section).
 */
export function RotatingStamp({
  text,
  centerContent,
  size = 190,
  className = '',
}: RotatingStampProps) {
  const pathId = `circlePath-${text.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)}`;

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full border border-white/15 bg-[#0D0D0D] shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 250 250"
        className="w-full h-full animate-slow-spin p-2"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M125,125 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0"
          />
        </defs>
        <text
          fill="#ffffff"
          fontSize="17"
          fontWeight="500"
          letterSpacing="3.4"
          className="uppercase font-display"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {centerContent}
      </div>
    </div>
  );
}
