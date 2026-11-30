import { siteConfig } from '@/data/siteConfig';
import { pricingPlans, connectionOptions, resellerCreditPackages } from '@/data/pricing';
import { absoluteUrl } from './seo';

const ORG_ID = `${siteConfig.domain}/#organization`;
const SITE_ID = `${siteConfig.domain}/#website`;

/** Strip [label](/path) links, **bold** and `code` markers so structured data holds plain text. */
export const plainText = (s = '') =>
  String(s)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim();

export function organizationLd() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: `${siteConfig.domain}/`,
    description: siteConfig.description,
    logo: { '@type': 'ImageObject', url: absoluteUrl('/logo-icon.png'), width: 512, height: 512 },
    image: absoluteUrl(siteConfig.ogImage),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        url: siteConfig.whatsappUrl,
        email: siteConfig.email,
        availableLanguage: ['English'],
        areaServed: ['US', 'CA', 'EU'],
      },
    ],
  };
}

export function websiteLd() {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${siteConfig.domain}/`,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    description: siteConfig.description,
    inLanguage: siteConfig.locale,
    publisher: { '@id': ORG_ID },
  };
}

/** Every enabled plan × screen count, so the price range is the real one ($35 … $209.97). */
function allPrices() {
  return pricingPlans.flatMap((p) => connectionOptions.map((c) => Math.round(p.price * c.multiplier * 100) / 100));
}

/** The IPTV subscription as a Service with the real price range and served regions. */
export function serviceLd() {
  const prices = allPrices();
  return {
    '@type': 'Service',
    '@id': `${siteConfig.domain}/#service`,
    name: 'Televo IPTV subscription',
    serviceType: 'IPTV subscription',
    description: siteConfig.description,
    provider: { '@id': ORG_ID },
    brand: { '@type': 'Brand', name: siteConfig.name },
    url: absoluteUrl('/pricing'),
    areaServed: siteConfig.servingRegions.map((name) => ({ '@type': 'Place', name })),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: Math.min(...prices).toFixed(2),
      highPrice: Math.max(...prices).toFixed(2),
      offerCount: prices.length,
      url: absoluteUrl('/pricing'),
      offers: pricingPlans.map((p) => ({
        '@type': 'Offer',
        name: `${p.name} plan (1 screen)`,
        price: p.price.toFixed(2),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: absoluteUrl('/pricing'),
      })),
    },
  };
}

export function webPageLd({ path, name, description, type = 'WebPage' }) {
  return {
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: siteConfig.locale,
  };
}

/** @param {{ name: string, path: string }[]} items — without Home, which is added first. */
export function breadcrumbLd(items) {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

/** @param {{ question: string, answer: string }[]} items */
export function faqLd(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: plainText(it.question),
      acceptedAnswer: { '@type': 'Answer', text: plainText(it.answer) },
    })),
  };
}

/** Wrap nodes in one @graph so they can reference each other by @id. */
export function graph(...nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes.flat().filter(Boolean) };
}

/** Reseller credit packages as a Service with the real price range ($399 … $1,999). */
export function resellerServiceLd() {
  const prices = resellerCreditPackages.map((p) => p.price);
  return {
    '@type': 'Service',
    '@id': `${siteConfig.domain}/reseller#service`,
    name: 'Televo IPTV reseller panel & credits',
    serviceType: 'IPTV reseller program',
    description: 'Reseller credit packages from 120 to 600 credits with an Xtream Codes panel; 1 credit equals 1 month for one client connection.',
    provider: { '@id': ORG_ID },
    url: absoluteUrl('/reseller'),
    areaServed: siteConfig.servingRegions.map((name) => ({ '@type': 'Place', name })),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: Math.min(...prices).toFixed(2),
      highPrice: Math.max(...prices).toFixed(2),
      offerCount: prices.length,
      url: absoluteUrl('/reseller'),
    },
  };
}

/** A blog article; author and publisher point at the Organization. */
export function articleLd(post, description) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title.length > 110 ? `${post.title.slice(0, 107)}...` : post.title,
    description,
    image: absoluteUrl(siteConfig.ogImage),
    datePublished: post.date,
    dateModified: post.updated || post.date,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    author: { '@type': 'Organization', '@id': ORG_ID, name: siteConfig.name, url: `${siteConfig.domain}/` },
    publisher: { '@id': ORG_ID },
    keywords: post.keywords?.join(', '),
    inLanguage: siteConfig.locale,
  };
}
