import { siteConfig } from '@/data/siteConfig';

/**
 * Absolute URL for a site path, always on https://www.televoiptv.net.
 * The site has no trailing slashes ("/pricing"), except the homepage ("/").
 */
export function absoluteUrl(path = '/') {
  return new URL(path, siteConfig.domain).toString();
}

/**
 * Next.js metadata for one page: title, description, canonical, Open Graph and Twitter,
 * all pointing at the same canonical URL.
 */
export function buildMetadata({ title, description, path = '/', type = 'website', image, imageAlt, publishedTime, modifiedTime, keywords, noindex = false }) {
  const url = absoluteUrl(path);
  const img = absoluteUrl(image || siteConfig.ogImage);
  const alt = imageAlt || 'Televo IPTV – premium 4K IPTV with 50,000+ live channels for the USA, Canada and Europe';
  return {
    title: { absolute: title },
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.ogLocale,
      images: [{ url: img, width: 1200, height: 630, alt, type: 'image/jpeg' }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: img, alt }] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
