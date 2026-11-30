import { siteConfig } from '@/data/siteConfig';
import { setupGuides } from '@/data/setupGuides';
import { blogPosts } from '@/data/blogPosts';
import { absoluteUrl } from '@/lib/seo';

/** Only canonical, indexable URLs, all on https://www. with real lastmod dates. */
export default function sitemap() {
  const updated = new Date(siteConfig.contentUpdated);

  const staticPages = [
    ['/', 1.0, 'weekly'],
    ['/pricing', 0.9, 'weekly'],
    ['/channels', 0.8, 'weekly'],
    ['/features', 0.8, 'monthly'],
    ['/devices', 0.8, 'monthly'],
    ['/setup', 0.8, 'monthly'],
    ['/reseller', 0.8, 'monthly'],
    ['/support', 0.7, 'monthly'],
    ['/faq', 0.7, 'monthly'],
    ['/about', 0.6, 'monthly'],
    ['/contact', 0.6, 'monthly'],
    ['/blog', 0.7, 'weekly'],
  ].map(([path, priority, changeFrequency]) => ({ url: absoluteUrl(path), lastModified: updated, changeFrequency, priority }));

  const guidePages = Object.keys(setupGuides).map((slug) => ({
    url: absoluteUrl(`/setup/${slug}`),
    lastModified: updated,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const postPages = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.updated || post.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const legalPages = ['/legal/privacy', '/legal/terms', '/legal/refund-policy', '/legal/cookies'].map((path) => ({
    url: absoluteUrl(path),
    lastModified: updated,
    changeFrequency: 'yearly',
    priority: 0.3,
  }));

  return [...staticPages, ...guidePages, ...postPages, ...legalPages];
}
