import seoManifest from '../../seo-manifest.json';
import { LANGUAGE_META, SUPPORTED_LANGUAGES, UiLanguage } from '../data/translations';

interface SeoManifestEntry {
  code: UiLanguage;
  dir: 'rtl' | 'ltr';
  locale: string;
  nativeName: string;
  brand: string;
  homeLabel: string;
  title: string;
  description: string;
  keywords: string;
  h1: string;
  features: string[];
  faq: Array<{ q: string; a: string }>;
}

const SEO_ENTRIES = seoManifest as SeoManifestEntry[];

/**
 * Extracts language code from URL path (e.g. /en, /fr/, /de) or returns null.
 */
export function getLanguageFromPath(pathname: string): UiLanguage | null {
  const segment = pathname.split('/').filter(Boolean)[0]?.toLowerCase();
  if (segment && (SUPPORTED_LANGUAGES as string[]).includes(segment)) {
    return segment as UiLanguage;
  }
  return null;
}

function upsertMeta(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function syncHreflangLinks(origin: string) {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove());

  for (const code of SUPPORTED_LANGUAGES) {
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', LANGUAGE_META[code].hreflang);
    link.setAttribute('href', `${origin}/${code}`);
    document.head.appendChild(link);
  }

  const xDefault = document.createElement('link');
  xDefault.setAttribute('rel', 'alternate');
  xDefault.setAttribute('hreflang', 'x-default');
  xDefault.setAttribute('href', `${origin}/ar`);
  document.head.appendChild(xDefault);
}

function syncAlternateLocales(activeLocale: string) {
  document.head
    .querySelectorAll('meta[property="og:locale:alternate"]')
    .forEach((n) => n.remove());

  for (const entry of SEO_ENTRIES) {
    if (entry.locale === activeLocale) continue;
    const meta = document.createElement('meta');
    meta.setAttribute('property', 'og:locale:alternate');
    meta.setAttribute('content', entry.locale);
    document.head.appendChild(meta);
  }
}

function syncJsonLd(entry: SeoManifestEntry, origin: string, pageUrl: string, logoUrl: string) {
  const id = 'seo-jsonld';
  let script = document.head.querySelector<HTMLScriptElement>(`#${id}`);
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  const payload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: entry.h1,
        url: pageUrl,
        image: logoUrl,
        inLanguage: entry.code,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        description: entry.description,
        featureList: entry.features,
        publisher: {
          '@type': 'Organization',
          name: entry.brand,
          url: origin,
          logo: logoUrl,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: entry.homeLabel,
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: entry.nativeName,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        inLanguage: entry.code,
        mainEntity: entry.faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
  script.textContent = JSON.stringify(payload);
}

/**
 * Updates document language, direction, title, meta tags, keywords, OpenGraph locales,
 * canonical, hreflang, and Schema.org JSON-LD (@graph) from seo-manifest.json.
 */
export function applySeoForLanguage(lang: UiLanguage) {
  const entry = SEO_ENTRIES.find((p) => p.code === lang) ?? SEO_ENTRIES[0];
  const origin = window.location.origin;
  const pageUrl = `${origin}/${entry.code}`;
  const logoUrl = `${origin}/logo-512x512.png`;

  document.documentElement.lang = entry.code;
  document.documentElement.dir = entry.dir;
  document.title = entry.title;

  upsertMeta('meta[name="description"]', { name: 'description' }, entry.description);
  upsertMeta('meta[name="keywords"]', { name: 'keywords' }, entry.keywords);
  upsertMeta(
    'meta[name="robots"]',
    { name: 'robots' },
    'index, follow, max-image-preview:large, max-snippet:-1',
  );
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, entry.title);
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, entry.description);
  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, pageUrl);
  upsertMeta('meta[property="og:image"]', { property: 'og:image' }, logoUrl);
  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, entry.brand);
  upsertMeta('meta[property="og:locale"]', { property: 'og:locale' }, entry.locale);
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, entry.title);
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, entry.description);
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, logoUrl);

  upsertCanonical(pageUrl);
  syncHreflangLinks(origin);
  syncAlternateLocales(entry.locale);
  syncJsonLd(entry, origin, pageUrl, logoUrl);
}
