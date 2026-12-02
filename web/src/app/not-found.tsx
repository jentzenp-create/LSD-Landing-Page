import Link from 'next/link';
import { Arrow } from '@/components/SunMark';

export const metadata = { title: 'Page not found' };

/** After hours: the sun has set on this URL, the navigation still works. */
export default function NotFound() {
  return (
    <section className="after-hours night" aria-labelledby="nf-title">
      <p className="label">404 · after hours</p>
      <h1 id="nf-title" className="t-mega" style={{ marginTop: '1.5rem', maxWidth: '10ch' }}>The sun set on this page.</h1>
      <p className="lede" style={{ marginTop: '1.75rem', color: '#d2cdc3' }}>
        The link may be old or mistyped. Everything else is still open.
      </p>
      <div className="btn-row" style={{ marginTop: '2.25rem' }}>
        <Link href="/" className="btn">Back to the homepage <Arrow className="arrow" /></Link>
        <Link href="/contact" className="btn btn--ghost">Book a call</Link>
      </div>
    </section>
  );
}
