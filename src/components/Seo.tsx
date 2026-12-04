import { useEffect } from 'react';

export interface SeoProps {
  title: string;
  description?: string;
  canonical?: string;
  noindex?: boolean;
}

/**
 * Lightweight, dependency-free SEO helper.
 *
 * Updates the document title, meta description, canonical link and robots
 * directive for the current route. Because QR Studio is a SPA, these tags
 * would otherwise stay identical for every route.
 */
export function Seo({ title, description, canonical, noindex }: SeoProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    if (description) setMeta('description', description);

    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonical;
    }

    if (noindex) {
      setMeta('robots', 'noindex, follow');
    } else {
      const robots = document.querySelector('meta[name="robots"]');
      if (robots) robots.remove();
    }
  }, [title, description, canonical, noindex]);

  return null;
}
