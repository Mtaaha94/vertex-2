import heroStudioJpg from '../assets/images/hero-engineering-studio.jpg';
import aboutCollaborationJpg from '../assets/images/about-architecture-collaboration.jpg';
import aboutCollaborationWebp from '../assets/images/about-architecture-collaboration.webp';
import aboutArchitectureJpg from '../assets/images/about-studio-architecture.jpg';
import aboutArchitectureWebp from '../assets/images/about-studio-architecture.webp';
import projectAgritradeJpg from '../assets/images/project-agritrade-architecture.jpg';
import projectAgritradeWebp from '../assets/images/project-agritrade-architecture.webp';
import projectApexsafetyJpg from '../assets/images/project-apexsafety-architecture.jpg';
import projectApexsafetyWebp from '../assets/images/project-apexsafety-architecture.webp';
import projectFleetpulseJpg from '../assets/images/project-fleetpulse-architecture.jpg';
import projectFleetpulseWebp from '../assets/images/project-fleetpulse-architecture.webp';
import insightSystemsJpg from '../assets/images/insight-systems-engineering.jpg';
import insightSystemsWebp from '../assets/images/insight-systems-engineering.webp';
import insightApiJpg from '../assets/images/insight-api-microservices.jpg';
import insightApiWebp from '../assets/images/insight-api-microservices.webp';
import insightCloudAiJpg from '../assets/images/insight-cloud-ai-infrastructure.jpg';
import insightCloudAiWebp from '../assets/images/insight-cloud-ai-infrastructure.webp';

export interface MediaAsset {
  src: string;
  webpSrc?: string;
  srcSet?: string;
  webpSrcSet?: string;
  sizes?: string;
  width: number;
  height: number;
}

export const SITE_MEDIA = {
  heroStudio: {
    src: heroStudioJpg,
    webpSrc: '/images/hero-engineering-studio.webp',
    webpSrcSet: '/images/hero-engineering-studio-720.webp 720w, /images/hero-engineering-studio-960.webp 960w, /images/hero-engineering-studio.webp 1376w',
    sizes: '(min-width: 1280px) 420px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)',
    width: 1376,
    height: 768,
  } satisfies MediaAsset,
  aboutCollaboration: {
    src: aboutCollaborationJpg,
    webpSrc: aboutCollaborationWebp,
    width: 1200,
    height: 896,
  } satisfies MediaAsset,
  aboutArchitecture: {
    src: aboutArchitectureJpg,
    webpSrc: aboutArchitectureWebp,
    width: 896,
    height: 1200,
  } satisfies MediaAsset,
  
  projects: {
    agritrade: {
      src: projectAgritradeJpg,
      webpSrc: projectAgritradeWebp,
      width: 1376,
      height: 768,
    } satisfies MediaAsset,
    apexsafety: {
      src: projectApexsafetyJpg,
      webpSrc: projectApexsafetyWebp,
      width: 1376,
      height: 768,
    } satisfies MediaAsset,
    fleetpulse: {
      src: projectFleetpulseJpg,
      webpSrc: projectFleetpulseWebp,
      width: 1376,
      height: 768,
    } satisfies MediaAsset,
    rowanVocational: {
      src: '/images/projects/rowan-vocational/main.jpg',
      width: 544,
      height: 544,
    } satisfies MediaAsset,
    oxmotive: {
      src: '/images/projects/oxmotive/main.jpg',
      width: 544,
      height: 544,
    } satisfies MediaAsset,
    brooksHub: {
      src: '/images/projects/brooks-hub/main.jpg',
      width: 544,
      height: 544,
    } satisfies MediaAsset,
    familyHop: {
      src: '/images/projects/familyhop/main.jpg',
      width: 544,
      height: 544,
    } satisfies MediaAsset,
    ptlExchange: {
      src: '/images/projects/ptl-exchange/main.jpg',
      width: 544,
      height: 544,
    } satisfies MediaAsset,
    fashionPass: {
      src: '/images/projects/fashionpass/main.jpg',
      width: 768,
      height: 292,
    } satisfies MediaAsset,
  },
  

  
  insightEditorial: {
    src: insightSystemsJpg,
    webpSrc: insightSystemsWebp,
    width: 1376,
    height: 768,
  } satisfies MediaAsset,
  insightApi: {
    src: insightApiJpg,
    webpSrc: insightApiWebp,
    width: 1376,
    height: 768,
  } satisfies MediaAsset,
  insightCloudAi: {
    src: insightCloudAiJpg,
    webpSrc: insightCloudAiWebp,
    width: 1376,
    height: 768,
  } satisfies MediaAsset,
} as const;

const INSIGHT_MEDIA_BY_SLUG: Record<string, MediaAsset> = {
  'building-scalable-web-applications': SITE_MEDIA.insightEditorial,
  'react-vs-angular-vs-nextjs': SITE_MEDIA.insightApi,
  'designing-reliable-nodejs-apis': SITE_MEDIA.insightCloudAi,
  'practical-ai-automation-for-businesses': SITE_MEDIA.insightCloudAi,
  'modern-enterprise-software-architecture': SITE_MEDIA.insightApi,
  'data-engineering-and-business-intelligence': SITE_MEDIA.insightEditorial,
};

export function getInsightMedia(slug: string): MediaAsset {
  return INSIGHT_MEDIA_BY_SLUG[slug] || SITE_MEDIA.insightEditorial;
}
