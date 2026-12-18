import type { Metadata } from 'next';
import { site } from '@/data/site';
import { GhlEmbed } from '@/components/GhlEmbed';

export const metadata: Metadata = {
  title: 'Book a call',
  description: 'Pick a time for a 30-minute call with Local Sun Digital, or send us a note. We reply within one business day.',
};

export default function Contact() {
  return (
    <>
      <link rel="preconnect" href="https://api.leadconnectorhq.com" />
      <link rel="preconnect" href="https://stcdn.leadconnectorhq.com" crossOrigin="" />
      <section className="page-hero night" aria-labelledby="page-title">
        <p className="label" data-reveal="fade" data-intro>Contact</p>
        <h1 id="page-title" className="page-hero__title t-xl" style={{ marginTop: '1.25rem' }}>
          Pick a time. We will bring a plan.
        </h1>
        <p className="page-hero__lede lede" style={{ color: '#d2cdc3' }}>
          30 minutes on where your leads come from, where they slip away and what we would build first. If none of the times work, book any slot and put your preferred time in the notes.
        </p>
      </section>

      <section className="paper section--tight" aria-labelledby="book-title">
        <div className="wrap contact-grid">
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <h2 id="book-title" className="label">Choose a date and time</h2>
            <GhlEmbed src={site.bookingUrl} id="BaehU5q6Dx4fjczoZ9TF_lsd" title="Book a call with Local Sun Digital" height={1100} fallback="Calendar not loading? Open it on its own page" />
          </div>
          <div style={{ display: 'grid', gap: 'clamp(2.5rem, 2rem + 2vw, 4rem)' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <h2 className="label">Or reach us directly</h2>
              <div className="direct">
                <a href={`mailto:${site.email}`}>
                  <span className="label">Email</span>
                  <span className="t-m display">{site.email}</span>
                </a>
                <a href={site.phoneHref}>
                  <span className="label">Call or text</span>
                  <span className="t-m display">{site.phone}</span>
                </a>
              </div>
              <p className="muted">{site.city}, {site.region}. We work with businesses across the US.</p>
            </div>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <h2 className="label">Send a note</h2>
              <GhlEmbed src={site.formUrl} id={`inline-${site.formId}`} title="Contact form" height={720} fallback="Form not loading? Open it on its own page" openLabel="Write us a note" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
