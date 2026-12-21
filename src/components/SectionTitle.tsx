interface SectionTitleProps {
  eyebrow: string;
  titlePrefix: string;
  titleAccent?: string;
  titleSuffix?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SparkleIcon({ className = 'w-3.5 h-3.5 text-[#88FF2A]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 14 15"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6.81319 14.6759C6.83947 14.8971 7.16053 14.8971 7.18681 14.6759L7.40705 12.8197C7.69143 10.4229 9.58112 8.53323 11.9779 8.24884L13.834 8.0286C14.0553 8.00233 14.0553 7.68127 13.834 7.65499L11.9779 7.43475C9.58112 7.15036 7.69143 5.26068 7.40705 2.86391L7.18681 1.00776C7.16053 0.786476 6.83947 0.786476 6.81319 1.00776L6.59296 2.86391C6.30857 5.26068 4.41888 7.15036 2.02209 7.43475L0.165943 7.65499C-0.0553144 7.68127 -0.0553144 8.00233 0.165943 8.0286L2.02209 8.24884C4.41888 8.53323 6.30857 10.4229 6.59296 12.8197L6.81319 14.6759Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Recreates Edigitaal's signature `.section-title` with 4-point `#88FF2A` sparkle eyebrow
 * and display `<h2>` featuring an italic `#88FF2A` highlight span.
 */
export function SectionTitle({
  eyebrow,
  titlePrefix,
  titleAccent,
  titleSuffix,
  align = 'left',
  className = '',
}: SectionTitleProps) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'text-center' : ''} ${className}`}>
      <div
        className={`inline-flex items-center gap-2.5 mb-4 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <SparkleIcon />
        <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-white/90">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-[clamp(2rem,3.6vw,3.35rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white text-balance">
        {titlePrefix}
        {titleAccent && (
          <>
            {' '}
            <span className="text-[#88FF2A] font-normal italic">{titleAccent}</span>
          </>
        )}
        {titleSuffix && <> {titleSuffix}</>}
      </h2>
    </div>
  );
}
