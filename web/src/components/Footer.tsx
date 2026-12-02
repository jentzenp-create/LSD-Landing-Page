import Link from 'next/link';
import { capabilities, nav, site } from '@/data/site';
import { LocalClock } from './LocalClock';

export function Footer() {
  return (
    <footer className="footer night">
      <div className="footer__top">
        <div>
          <p className="label">In {site.city}, {site.region} right now</p>
          <LocalClock />
        </div>
        <div>
          <h2 className="label">What we build</h2>
          <ul>
            {capabilities.map((c) => (
              <li key={c.slug}><Link href={`/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="label">Studio</h2>
          <ul>
            {nav.filter((n) => n.href !== '/ai-agents').map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="label">Talk to us</h2>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            {site.social.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer__bottom mono">
        <span>© {new Date().getFullYear()} {site.name}, a {site.legalName} company</span>
        <span>
          <Link href="/privacy">Privacy</Link> · <Link href="/terms-conditions">SMS terms</Link>
        </span>
      </div>
    </footer>
  );
}
