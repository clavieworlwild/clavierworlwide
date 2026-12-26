import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

interface SeoPageEntry {
  code: string;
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
  faq: Array<{q: string; a: string}>;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function generateMultilingualSeoPages(distDir: string) {
  const manifestPath = path.resolve(__dirname, 'seo-manifest.json');
  const indexHtmlPath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(manifestPath) || !fs.existsSync(indexHtmlPath)) {
    return;
  }

  const pages = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as SeoPageEntry[];
  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  const siteUrl = (process.env.APP_URL || 'https://ais-pre-fushbkch6ziyv3dptgo354-40385072058.europe-west1.run.app').replace(/\/+$/, '');

  const hreflangTags = [
    ...pages.map(
      (p) => `    <link rel="alternate" hreflang="${p.code}" href="${siteUrl}/${p.code}" />`,
    ),
    `    <link rel="alternate" hreflang="x-default" href="${siteUrl}/ar" />`,
  ].join('\n');

  for (const page of pages) {
    const pageUrl = `${siteUrl}/${page.code}`;
    const safeTitle = escapeHtml(page.title);
    const safeDesc = escapeHtml(page.description);
    const safeKeywords = escapeHtml(page.keywords);
    const safeBrand = escapeHtml(page.brand);
    const logoUrl = `${siteUrl}/logo-512x512.png`;

    const navLinksHtml = pages
      .map((p) => {
        const label = p.code === 'ar' && page.code !== 'ar' ? 'Arabic' : p.nativeName;
        return `<a href="/${p.code}" hreflang="${p.code}">${escapeHtml(label)}</a>`;
      })
      .join(' · ');

    const alternateLocaleTags = pages
      .filter((alt) => alt.locale !== page.locale)
      .map((alt) => `    <meta property="og:locale:alternate" content="${alt.locale}" />`)
      .join('\n');

    const jsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: page.h1,
          url: pageUrl,
          image: logoUrl,
          inLanguage: page.code,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          description: page.description,
          featureList: page.features,
          publisher: {
            '@type': 'Organization',
            name: page.brand,
            url: siteUrl,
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
              name: page.homeLabel,
              item: `${siteUrl}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: page.nativeName,
              item: pageUrl,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          inLanguage: page.code,
          mainEntity: page.faq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    });

    const noscriptHtml = `<noscript><main dir="${page.dir}" lang="${page.code}"><h1>${escapeHtml(page.h1)}</h1><p>${safeDesc}</p><ul>${page.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>${page.faq.map((item) => `<section><h2>${escapeHtml(item.q)}</h2><p>${escapeHtml(item.a)}</p></section>`).join('')}<nav>${navLinksHtml}</nav></main></noscript>`;

    const html = baseHtml
      .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${page.code}" dir="${page.dir}">`)
      .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
        `<meta name="description" content="${safeDesc}" />`,
      )
      .replace(
        /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/,
        `<meta name="keywords" content="${safeKeywords}" />`,
      )
      .replace(
        /<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:site_name" content="${safeBrand}" />`,
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:title" content="${safeTitle}" />`,
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:description" content="${safeDesc}" />`,
      )
      .replace(
        /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:image" content="${logoUrl}" />`,
      )
      .replace(
        /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
        `<meta name="twitter:image" content="${logoUrl}" />`,
      )
      .replace(
        '</head>',
        `    <link rel="canonical" href="${pageUrl}" />\n    <meta property="og:url" content="${pageUrl}" />\n    <meta property="og:locale" content="${page.locale}" />\n${alternateLocaleTags}\n    <meta name="twitter:title" content="${safeTitle}" />\n    <meta name="twitter:description" content="${safeDesc}" />\n${hreflangTags}\n    <script id="seo-jsonld" type="application/ld+json">${jsonLd}</script>\n  </head>`,
      )
      .replace('</body>', `    ${noscriptHtml}\n  </body>`);

    const langDir = path.resolve(distDir, page.code);
    fs.mkdirSync(langDir, {recursive: true});
    fs.writeFileSync(path.resolve(langDir, 'index.html'), html, 'utf-8');

    // Keep root dist/index.html fully populated with canonical pointing to /ar,
    // all 11 hreflang links, OpenGraph locale/URL, JSON-LD, and noscript content.
    if (page.code === 'ar') {
      fs.writeFileSync(indexHtmlPath, html, 'utf-8');
    }
  }

  // Generate sitemap.xml with hreflang alternates for Google Search Console
  const today = new Date().toISOString().split('T')[0];
  const urlEntries = pages
    .map((p) => {
      const alternates = [
        ...pages.map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${alt.code}" href="${siteUrl}/${alt.code}" />`,
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/ar" />`,
      ].join('\n');
      return `  <url>\n    <loc>${siteUrl}/${p.code}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${p.code === 'ar' || p.code === 'en' || p.code === 'fr' ? '1.0' : '0.9'}</priority>\n${alternates}\n  </url>`;
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlEntries}\n</urlset>\n`;
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Generate robots.txt pointing to sitemap.xml
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
  fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf-8');
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates real static per-language HTML files (/ar, /en, /fr, ... /ru),
      // sitemap.xml with hreflang, and robots.txt for Google Search Console indexing.
      {
        name: 'generate-multilingual-seo-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          generateMultilingualSeoPages(path.resolve(__dirname, 'dist'));
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
