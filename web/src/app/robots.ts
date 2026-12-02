import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Private, client-specific and internal pages served from the legacy app
      disallow: ['/proposals/', '/onboarding', '/onboarding-admin', '/studio', '/packages', '/card/vcard'],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
