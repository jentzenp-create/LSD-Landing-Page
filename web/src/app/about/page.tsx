import type { Metadata } from 'next';
import Image from 'next/image';
import { photos, site } from '@/data/site';
import { SunsetCta } from '@/components/SunsetCta';

export const metadata: Metadata = {
  title: 'About us',
  description: 'Local Sun Digital is a Lake Tahoe, California agency building AI growth systems for local and service businesses since 2022. Founded by Jentzen Pepple.',
};

const values = [
  { name: 'Local means personal', body: 'You talk to the people doing the work. We learn your business, your customers and your town before we write a word.' },
  { name: 'Systems over campaigns', body: 'A campaign ends. A system keeps bringing in leads and following up after we hand it over, and it gets better every month.' },
  { name: 'Honest numbers', body: 'We report calls, booked appointments and revenue where we can see it, not impressions. If something is not working, you hear it from us first.' },
  { name: 'AI with a person behind it', body: 'Agents do the repetitive work quickly. People on our team set the rules, review the conversations and step in when judgment matters.' },
];

export default function About() {
  return (
    <>
      <section className="page-hero night" aria-labelledby="page-title">
        <p className="label" data-reveal="fade" data-intro>About</p>
        <h1 id="page-title" className="page-hero__title t-xl" style={{ marginTop: '1.25rem' }}>
          We help local businesses shine, with systems that keep working after hours.
        </h1>
      </section>

      <section className="paper section" aria-labelledby="story-title">
        <div className="wrap about-split">
          <figure className="portrait" data-reveal="clip">
            <Image src="/brand/jentzen.png" alt="Jentzen Pepple, founder of Local Sun Digital, at his desk" width={1254} height={1254} sizes="(max-width: 767px) 100vw, 40vw" />
          </figure>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <h2 id="story-title" className="t-l" data-split="lines">Since {site.since}. Based in {site.city}.</h2>
            <p className="lede" data-reveal="fade">
              {site.founder} started Local Sun Digital to take the digital side of the business off local owners’ plates, so they can focus on the work they are good at.
            </p>
            <p className="muted prose-w" data-reveal="fade">
              We began with websites and local SEO. As AI tools matured, we started building the follow-up that most agencies leave to the client: agents that answer every lead, ask for reviews and book appointments. Today we build the whole system, from the first search to the booked call, for roofers, insurance agents, financial advisors, clinics and other businesses that run on trust.
            </p>
            <p className="muted prose-w" data-reveal="fade">
              Our first long-term client, Louisville HVAC Pros, has been with us since {site.since}. Their revenue has doubled since then.
            </p>
          </div>
        </div>
      </section>

      <figure className="night photo-band photo-band--caption" data-reveal="clip">
        <Image src={photos.tahoe.src} alt={photos.tahoe.alt} width={1584} height={672} sizes="100vw" />
        <figcaption className="label">Home base · Lake Tahoe, California</figcaption>
      </figure>

      <section className="paper paper-2 section" aria-labelledby="values-title">
        <div className="wrap" style={{ display: 'grid', gap: '2.5rem' }}>
          <h2 id="values-title" className="t-l" data-split="lines">How we work</h2>
          <ul className="values">
            {values.map((v) => (
              <li key={v.name} data-reveal="up">
                <h3 className="t-m display">{v.name}</h3>
                <p className="muted prose-w">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SunsetCta title="Tell us what is holding the business back." />
    </>
  );
}
