import type { NextConfig } from 'next';

// Everything the new site does not own (proposals, games, client mockups, onboarding, studio,
// packages, the onboarding API) is still served by the legacy Vite project on try.localsundigital.com.
// The root domain proxies those paths, so every link already sent keeps working on both hosts.
const LEGACY = process.env.LEGACY_ORIGIN ?? 'https://try.localsundigital.com';

const legacyPrefixes = [
  'proposals', 'games', 'play', 'arcade', 'onboarding', 'baxter-advisors', 'dr-leslie-k', 'rsr-partners',
  'gatherly', 'lake-tahoe-pontoons', 'perks', 'api', 'assets',
];
const legacyPages = ['studio', 'onboarding-admin', 'packages', 'richard-rodman', 'dugan-insurance'];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'storage.googleapis.com', pathname: '/wordformai-images/**' }],
  },
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/services', destination: '/', permanent: true },
      { source: '/services/seo', destination: '/seo', permanent: true },
      { source: '/services/web-design', destination: '/web-design', permanent: true },
      { source: '/services/lead-generation', destination: '/cold-email', permanent: true },
      { source: '/services/ai-automation', destination: '/ai-agents', permanent: true },
      { source: '/services/review-automation', destination: '/ai-agents', permanent: true },
      { source: '/services/:rest*', destination: '/contact', permanent: false },
      { source: '/mobile-lab', destination: '/', permanent: false },
      { source: '/work/four-year-partner', destination: '/work/louisville-hvac-pros', permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        ...legacyPrefixes.flatMap((p) => [
          { source: `/${p}`, destination: `${LEGACY}/${p}` },
          { source: `/${p}/:path*`, destination: `${LEGACY}/${p}/:path*` },
        ]),
        ...legacyPages.map((p) => ({ source: `/${p}`, destination: `${LEGACY}/${p}` })),
      ],
      // Root-level files the legacy pages reference (logos, headshots, videos). Only paths with a
      // file extension, so unknown page URLs still reach the designed 404.
      fallback: [{ source: '/:file([^/]+\\.[a-zA-Z0-9]+)', destination: `${LEGACY}/:file` }],
    };
  },
};

export default nextConfig;
