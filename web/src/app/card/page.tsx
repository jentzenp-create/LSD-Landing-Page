import type { Metadata } from 'next';
import Image from 'next/image';
import QRCode from 'qrcode';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: `${site.founder}, ${site.name}`,
  description: `Contact card for ${site.founder}, founder of ${site.name}. Save the contact or scan to share.`,
};

export default async function Card() {
  const qr = await QRCode.toString(`${site.url}/card`, { type: 'svg', margin: 0, color: { dark: '#0f1012', light: '#f4f1ea' } });
  return (
    <section className="solo night" aria-labelledby="page-title">
      <div className="solo__inner">
        <div className="biz-card" data-reveal="up" data-intro>
          <div className="biz-card__head">
            <Image src="/brand/jentzen.png" alt="" width={160} height={160} />
            <div>
              <h1 id="page-title" className="t-m display">{site.founder}</h1>
              <p className="muted">Founder, {site.name}</p>
            </div>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.25rem' }}>
            <li><a className="rise-link" href={site.phoneHref}><span>{site.phone}</span></a></li>
            <li><a className="rise-link" href={`mailto:${site.email}`}><span>{site.email}</span></a></li>
            <li><a className="rise-link" href={site.url}><span>localsundigital.com</span></a></li>
          </ul>
          <div className="btn-row">
            <a className="btn" href="/card/vcard" download="jentzen-pepple.vcf" data-no-transition>Save contact</a>
            <a className="btn btn--ghost" href="/contact">Book a call</a>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <div className="qr" role="img" aria-label="QR code that opens this contact card" dangerouslySetInnerHTML={{ __html: qr }} />
          <p className="muted" style={{ fontSize: 'var(--t-s)' }}>Show this code to share the card. It opens localsundigital.com/card.</p>
        </div>
      </div>
    </section>
  );
}
