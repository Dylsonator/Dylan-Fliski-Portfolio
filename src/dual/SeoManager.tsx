import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getMetadata } from './metadata';
import { websitePackages } from '../web/data';


const SITE = 'https://dylanfliski.com';
const DEFAULT_OG = `${SITE}/images/dylan-full-logo.png`;

function setMeta(selector: string, create: () => HTMLMetaElement, content: string) {
  let node = document.head.querySelector<HTMLMetaElement>(selector);
  if (!node) { node = create(); document.head.appendChild(node); }
  node.setAttribute('content', content);
}

/** Minimal route metadata for this existing Vite SPA. No SEO ranking claims. */
export function SeoManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    const normalised = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
    const meta = getMetadata(normalised);
    // Root and /games both show the game homepage; avoid duplicate canonical URLs.
    const canonical = `${SITE}${normalised === '/games' ? '/' : normalised}`;
    document.title = meta.title;
    setMeta('meta[name="description"]', () => {
      const el = document.createElement('meta'); el.name = 'description'; return el;
    }, meta.description);
    const og = (property: string, content: string) => setMeta(`meta[property="${property}"]`, () => {
      const el = document.createElement('meta'); el.setAttribute('property', property); return el;
    }, content);
    og('og:title', meta.title);
    og('og:description', meta.description);
    og('og:type', meta.type || 'website');
    og('og:url', canonical);
    const image = meta.image ? new URL(meta.image, SITE).href : DEFAULT_OG;
    og('og:image', image);
    setMeta('meta[name="twitter:card"]', () => {
      const el = document.createElement('meta'); el.name = 'twitter:card'; return el;
    }, 'summary_large_image');
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = canonical;
    setMeta('meta[name="theme-color"]', () => {
      const el = document.createElement('meta'); el.name = 'theme-color'; return el;
    }, normalised.startsWith('/web') ? '#f9faf6' : '#0d0e11');

    let ld = document.head.querySelector<HTMLScriptElement>('script[data-dual-portfolio-ld]');
    if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.dataset.dualPortfolioLd = 'true'; document.head.appendChild(ld); }
    const provider = { '@type': 'Person', name: 'Dylan Fliski', url: SITE, jobTitle: normalised.startsWith('/web') ? 'Freelance Web Developer' : 'Games Programmer', address: { '@type': 'PostalAddress', addressLocality: 'Cheltenham', addressCountry: 'GB' } };
    if (normalised === '/') {
      ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': [provider, { '@type': 'WebSite', name: 'Dylan Fliski', url: SITE }] });
    } else if (normalised === '/web/services') {
      ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', name: 'Small Business Website Development', provider, areaServed: { '@type': 'Country', name: 'United Kingdom' }, offers: websitePackages.map(pkg => ({ '@type': 'Offer', name: pkg.name, price: pkg.priceGBP, priceCurrency: 'GBP' })) });
    } else {
      ld.textContent = '';
    }
  }, [pathname]);
  return null;
}
