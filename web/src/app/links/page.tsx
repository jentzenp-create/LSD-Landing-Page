import type { Metadata } from 'next';
import Image from 'next/image';
import { site } from '@/data/site';
import { Arrow } from '@/components/SunMark';

export const metadata: Metadata = {
  title: 'Links',
  description: 'Book a call, see our work and find Local Sun Digital on social media.',
  alternates: { canonical: '/links' },
};

// PLACEHOLDER LIST: mirror the current GHL link-in-bio page once Jentzen shares its URL.
const links = [
  { label: 'Book a free strategy call', href: '/contact' },
  { label: 'See our work', href: '/work' },
  { label: 'What are AI agents?', href: '/blog/what-is-an-ai-agent' },
  { label: 'Read the blog', href: '/blog' },
  ...site.social.map((s) => ({ label: s.label, href: s.href })),
  { label: 'Email us', href: `mailto:${site.email}` },
];

export default function Links() {
  return (
    <section className="solo night" aria-labelledby="page-title">
      <div className="solo__inner">
        <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
          <Image src="/brand/jentzen.png" alt="Jentzen Pepple" width={160} height={160} style={{ width: '4.5rem', height: '4.5rem', borderRadius: '50%', objectFit: 'cover' }} />
          <h1 id="page-title" className="t-l">{site.name}</h1>
          <p className="muted">{site.role}. {site.city}, {site.region}.</p>
        </div>
        <ul className="link-stack">
          {links.map((l) => {
            const external = l.href.startsWith('http');
            return (
              <li key={l.href} data-reveal="up">
                <a href={l.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span>{l.label}</span>
                  <Arrow />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
