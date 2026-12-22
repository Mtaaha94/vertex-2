import type { ServiceItem } from '../data/services';
import { ServiceIcon } from './ServiceIcon';

const SERVICE_ARTWORK: Record<string, { file: string; alt: string; webpOnly?: boolean }> = {
  'web-development': {
    file: 'web-development',
    alt: 'Web storefront and checkout interface illustration',
  },
  'custom-software': {
    file: 'custom-software',
    alt: 'Custom business rules guiding orders, approvals, and invoicing',
    webpOnly: true,
  },
  'mobile-development': {
    file: 'mobile-app',
    alt: 'Mobile wallet app interface illustration',
  },
  'ai-machine-learning': {
    file: 'ai-ml',
    alt: 'Machine learning model and prediction interface illustration',
  },
  'backend-api-development': {
    file: 'backend-api',
    alt: 'API gateway connecting web, mobile, database, and event services',
  },
  'data-engineering': {
    file: 'data-systems',
    alt: 'Data pipeline, warehouse, and analytics dashboard illustration',
  },
  'enterprise-software': {
    file: 'enterprise-erp',
    alt: 'Enterprise inventory and purchasing system illustration',
  },
  'ui-ux-design': {
    file: 'ui-ux-design',
    alt: 'Product interface design system illustration',
  },
  'cloud-devops': {
    file: 'cloud-devops',
    alt: 'Cloud infrastructure and deployment pipeline illustration',
  },
};

interface ServiceArtworkProps {
  service: Pick<ServiceItem, 'slug' | 'category' | 'iconName'>;
  className?: string;
}

export function ServiceArtwork({ service, className = '' }: ServiceArtworkProps) {
  const artwork = SERVICE_ARTWORK[service.slug];

  if (artwork) {
    return (
      <div className={`relative h-[380px] md:h-auto md:self-stretch overflow-hidden bg-[#141414] border border-white/10 md:rounded-[38px] m-2 ${className}`}>
        <picture className="block h-full w-full">
          {!artwork.webpOnly && <source srcSet={`/images/${artwork.file}.webp`} type="image/webp" />}
          <img
            src={`/images/${artwork.file}.${artwork.webpOnly ? 'webp' : 'svg'}`}
            alt={artwork.alt}
            width={600}
            height={1216}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        </picture>
      </div>
    );
  }

  return (
    <div className={`bg-[#151414] md:rounded-[38px] m-2 flex flex-col items-center justify-center p-8 min-h-[220px] border border-white/10 ${className}`}>
      <span className="w-16 h-16 rounded-full bg-black border border-white/15 text-[#88FF2A] group-hover:bg-[#88FF2A] group-hover:text-black flex items-center justify-center transition-colors mb-4">
        <ServiceIcon name={service.iconName} className="w-7 h-7" />
      </span>
      <span className="text-xs font-medium uppercase tracking-wider text-white/50 text-center">
        {service.category}
      </span>
    </div>
  );
}
