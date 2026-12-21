import { useState } from 'react';
import { Layers } from 'lucide-react';
import type { MediaAsset } from '../data/media';

interface MediaFrameProps {
  src: string | MediaAsset;
  alt: string;
  decorative?: boolean;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
  width?: number;
  height?: number;
  fallbackLabel?: string;
}

export function MediaFrame({
  src,
  alt,
  decorative = false,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  priority = false,
  width,
  height,
  fallbackLabel,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  const resolvedSrc = typeof src === 'string' ? src : src.src;
  const resolvedWebp = typeof src === 'string' ? undefined : src.webpSrc;
  const resolvedSrcSet = typeof src === 'string' ? undefined : src.srcSet;
  const resolvedWebpSrcSet = typeof src === 'string' ? undefined : src.webpSrcSet;
  const resolvedSizes = typeof src === 'string' ? undefined : src.sizes;
  const resolvedWidth = width ?? (typeof src === 'string' ? undefined : src.width);
  const resolvedHeight = height ?? (typeof src === 'string' ? undefined : src.height);
  const effectiveLoading = priority ? 'eager' : loading;

  if (failed || !resolvedSrc) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#15181E] to-[#0D0F12] text-neutral-300 border border-white/10 ${className}`}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : alt}
        aria-hidden={decorative ? true : undefined}
      >
        <Layers className="w-8 h-8 text-[#C7F22E] mb-2" strokeWidth={1.5} />
        {!decorative && (
          <span className="text-xs font-medium tracking-wide text-neutral-400 px-4 text-center">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#15181E] ${className}`}>
      <picture className="block w-full h-full">
        {(resolvedWebp || resolvedWebpSrcSet) && (
          <source srcSet={resolvedWebpSrcSet || resolvedWebp} sizes={resolvedSizes} type="image/webp" />
        )}
        <img
          src={resolvedSrc}
          srcSet={resolvedSrcSet}
          sizes={resolvedSizes}
          alt={decorative ? '' : alt}
          aria-hidden={decorative ? true : undefined}
          width={resolvedWidth}
          height={resolvedHeight}
          loading={effectiveLoading}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </picture>
    </div>
  );
}
