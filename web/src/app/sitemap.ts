import type { MetadataRoute } from 'next';
import { capabilities, projects, site } from '@/data/site';
import { getPublishedPosts } from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/work', '/about', '/contact', '/blog', '/privacy', '/terms-conditions'];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p === '/' ? '' : p}`, priority: p === '/' ? 1 : 0.7 })),
    ...capabilities.map((c) => ({ url: `${site.url}/${c.slug}`, priority: 0.9 })),
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, priority: 0.6 })),
    ...getPublishedPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
