import { useEffect } from 'react';
import { BRAND } from '../config/brand';
import { buildSeoSchemaGraph, normalizePathname, resolveRouteSeo } from '../data/schema';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  ogType = 'website',
  noindex = false,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    const origin = import.meta.env.PROD ? BRAND.canonicalOrigin : window.location.origin;
    const cleanPath = normalizePathname(path);
    const canonicalUrl = `${origin}${cleanPath === '/' ? '/' : cleanPath}`;
    const routeSeo = resolveRouteSeo(cleanPath);
    const ogImageUrl = `${origin}${routeSeo.image?.src || BRAND.socialImage.path}`;
    const ogImageAlt = routeSeo.image?.alt || BRAND.socialImage.alt;
    const ogImageWidth = routeSeo.image?.width || BRAND.socialImage.width;
    const ogImageHeight = routeSeo.image?.height || BRAND.socialImage.height;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', BRAND.name);
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('property', 'og:image:alt', ogImageAlt);
    upsertMeta('property', 'og:image:width', String(ogImageWidth));
    upsertMeta('property', 'og:image:height', String(ogImageHeight));
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImageUrl);
    upsertMeta('name', 'twitter:image:alt', ogImageAlt);
    const effectiveNoindex = noindex || Boolean(routeSeo.noindex);
    const robotsContent =
      routeSeo.robotsDirective || (effectiveNoindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('name', 'robots', robotsContent);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const mergedSeo = {
      ...routeSeo,
      path: cleanPath,
      title,
      description,
      ogType,
      noindex: effectiveNoindex,
      robotsDirective: robotsContent,
    };
    const schemaGraph = buildSeoSchemaGraph(mergedSeo, origin);
    const serialized = JSON.stringify(schemaGraph);

    // Maintain exactly one unified JSON-LD script element across SSR hydration and SPA transitions
    const allSchemaScripts = Array.from(
      document.head.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')
    );
    let primaryScript = document.head.querySelector<HTMLScriptElement>(
      'script[data-tav-seo="true"]'
    );

    allSchemaScripts.forEach((node) => {
      if (node !== primaryScript) {
        node.remove();
      }
    });

    if (!primaryScript) {
      primaryScript = document.createElement('script');
      primaryScript.id = 'tav-structured-data';
      primaryScript.type = 'application/ld+json';
      primaryScript.setAttribute('data-tav-seo', 'true');
      document.head.appendChild(primaryScript);
    }

    if (
      primaryScript.getAttribute('data-seo-path') !== cleanPath ||
      primaryScript.textContent !== serialized
    ) {
      primaryScript.setAttribute('data-seo-path', cleanPath);
      primaryScript.textContent = serialized;
    }
  }, [title, description, path, ogType, noindex]);

  return null;
}
