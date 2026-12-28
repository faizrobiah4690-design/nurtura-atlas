import type { BookEntry, Lang } from '../types/parenting';
import type { AppView } from '../data/uiCopy';
import { OG_IMAGE, ROUTE_SEO, SEO_FAQ, SITE_NAME, SITE_URL, pick } from '../data/seo';
import { buildAppPath, type ParsedRoute } from './router';

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    const match = /\[(\w+(?::\w+)?)="([^"]+)"\]/.exec(selector);
    if (match) el.setAttribute(match[1], match[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

/** Keep title, description, canonical, hreflang, Open Graph, Twitter and
 *  JSON-LD in sync with the current SPA route and language, so shared links
 *  and JS-rendering crawlers see page-specific metadata. */
export function applySeo(route: ParsedRoute, lang: Lang, book?: BookEntry) {
  const view: AppView = route.view;
  const base = ROUTE_SEO[view];
  const path = buildAppPath(route);
  const canonical = `${SITE_URL}${path === '/' ? '/' : path}`;

  let title = pick(base.title, lang);
  let description = pick(base.description, lang);
  if (book) {
    title =
      lang === 'bm'
        ? `${book.title} — Ringkasan Buku #${book.number} | Nurtura Atlas`
        : `${book.title} — Book #${book.number} Summary | Nurtura Atlas`;
    description = pick(book.oneLineEssence, lang);
  }

  document.documentElement.lang = lang === 'bm' ? 'ms' : 'en';
  document.title = title;
  setMeta('meta[name="description"]', 'content', description);
  setLink('canonical', canonical);
  setLink('alternate', `${canonical}?lang=bm`, 'ms-MY');
  setLink('alternate', `${canonical}?lang=en`, 'en');
  setLink('alternate', canonical, 'x-default');

  setMeta('meta[property="og:type"]', 'content', book ? 'article' : 'website');
  setMeta('meta[property="og:site_name"]', 'content', SITE_NAME);
  setMeta('meta[property="og:locale"]', 'content', lang === 'bm' ? 'ms_MY' : 'en_US');
  setMeta('meta[property="og:locale:alternate"]', 'content', lang === 'bm' ? 'en_US' : 'ms_MY');
  setMeta('meta[property="og:url"]', 'content', canonical);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:image"]', 'content', OG_IMAGE);
  setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('meta[name="twitter:image"]', 'content', OG_IMAGE);

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: ['ms-MY', 'en'],
      description: pick(ROUTE_SEO.atlas.description, lang),
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#app`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any (web browser)',
      inLanguage: ['ms-MY', 'en'],
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'MYR' },
      audience: { '@type': 'Audience', audienceType: 'Parents' },
      description: pick(ROUTE_SEO.atlas.description, lang),
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      inLanguage: lang === 'bm' ? 'ms-MY' : 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  ];
  if (view === 'atlas' && !book) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      inLanguage: lang === 'bm' ? 'ms-MY' : 'en',
      mainEntity: SEO_FAQ.map((item) => ({
        '@type': 'Question',
        name: pick(item.question, lang),
        acceptedAnswer: { '@type': 'Answer', text: pick(item.answer, lang) },
      })),
    });
  }
  if (book) {
    graph.push({
      '@type': 'Book',
      '@id': `${canonical}#book`,
      name: book.title,
      author: book.authors.map((name) => ({ '@type': 'Person', name })),
      inLanguage: ['ms-MY', 'en'],
      description,
      url: canonical,
    });
  }

  let script = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]#nurtura-jsonld'
  );
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'nurtura-jsonld';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}
