import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/data/site';
import { SunsetCta } from '@/components/SunsetCta';
import { RevenueChart } from '@/components/RevenueChart';

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.client} case study`;
  return {
    title,
    description: p.description,
    openGraph: { title, description: p.description, images: [p.cover?.src ?? '/og.png'] },
  };
}

export default async function CaseStudy({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <article>
        <header className="page-hero night">
          <p className="crumbs label"><Link href="/work">Work</Link><span aria-hidden="true">/</span><span>{p.client}</span></p>
          <h1 className="page-hero__title t-xl">{p.title}</h1>
          <p className="page-hero__lede lede" style={{ color: '#d2cdc3' }}>{p.summary}</p>
          <dl className="case-meta" style={{ marginTop: 'clamp(2.5rem, 2rem + 3vw, 4.5rem)' }} data-reveal="fade" data-intro data-delay="0.45">
            <div><dt className="label">Client</dt><dd>{p.client}</dd></div>
            <div><dt className="label">Where</dt><dd>{p.location ?? 'United States'}</dd></div>
            <div><dt className="label">What we did</dt><dd>{p.services.join(', ')}</dd></div>
            <div><dt className="label">When</dt><dd>{p.year}</dd></div>
          </dl>
        </header>

        <section className="night section--tight" style={{ paddingTop: 0 }} aria-label="The site">
          <div className="wrap">
            {p.cover ? (
              <div className="case-pair">
                <figure className="case-shot case-shot--hero">
                  <Image src={p.cover.src} alt={p.cover.alt} width={1440} height={900} sizes="(max-width: 767px) 100vw, 75vw" loading="eager" fetchPriority="high" />
                </figure>
                {p.mobile && (
                  <figure className="case-shot" data-reveal="clip" data-delay="0.1">
                    <Image src={p.mobile.src} alt={p.mobile.alt} width={390} height={844} sizes="(max-width: 767px) 60vw, 22vw" />
                  </figure>
                )}
              </div>
            ) : (
              <div className="case-shot" style={{ aspectRatio: '16 / 7' }}>
                <span className="type-cover">
                  <span>
                    <span className="type-cover__stat" style={{ display: 'block' }}>{p.stat?.value}</span>
                    <span className="type-cover__label mono" style={{ display: 'block' }}>{p.stat?.label}</span>
                  </span>
                </span>
              </div>
            )}
            {p.url && (
              <p style={{ marginTop: '1.25rem' }} className="mono">
                <a className="inline-link" href={p.url} target="_blank" rel="noopener noreferrer">Visit {p.url.replace('https://', '')}</a>
              </p>
            )}
          </div>
        </section>

        <section className="paper section" aria-labelledby="challenge-title">
          <div className="wrap" style={{ display: 'grid', gap: 'clamp(3rem, 2rem + 4vw, 6rem)' }}>
            <div className="case-body">
              <h2 id="challenge-title" className="label">The challenge</h2>
              <p className={`t-m display${p.placeholder && p.challenge.startsWith('Placeholder') ? ' ph' : ''}`} data-split="lines">{p.challenge}</p>
            </div>
            <div className="case-body">
              <h2 className="label">What we built</h2>
              <ol className="lede" style={{ maxWidth: '44ch' }}>
                {p.approach.map((a) => (
                  <li key={a} className={a.startsWith('Placeholder') ? 'ph' : undefined} data-reveal="up">{a}</li>
                ))}
              </ol>
            </div>
            <div className="case-body">
              <h2 className="label">The result</h2>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                {p.stat && (
                  <p data-reveal="up">
                    <span className={`stat__value${p.stat.placeholder ? ' ph' : ''}`} style={{ display: 'block', color: 'var(--c-accent)' }}>{p.stat.value}</span>
                    <span className="lede" style={{ display: 'block', marginTop: '0.75rem' }}>{p.stat.label}</span>
                  </p>
                )}
                <p className="muted prose-w" data-reveal="fade">{p.result}</p>
                {p.placeholder && <p><span className="ph-note">Draft: results and testimonial to confirm</span></p>}
              </div>
            </div>
            {p.chart && <RevenueChart chart={p.chart} />}
            {p.evidence && (
              <figure className="evidence" data-reveal="up">
                <Image src={p.evidence.src} alt={p.evidence.alt} width={p.evidence.width} height={p.evidence.height} sizes="(max-width: 767px) 100vw, 80vw" />
                <figcaption className="muted">{p.evidence.caption}</figcaption>
              </figure>
            )}
          </div>
        </section>

        {p.quote && (
          <section className="night section" aria-label={`What ${p.client} says`}>
            <div className="wrap">
              <figure className="quote" style={{ maxWidth: '52rem' }} data-reveal="up">
                <blockquote>“{p.quote.quote}”</blockquote>
                <figcaption>
                  <span>{p.quote.name ?? p.quote.company}</span>
                  <span className="label">{p.quote.name ? `${p.quote.role}, ${p.quote.company}` : p.quote.role}</span>
                </figcaption>
              </figure>
            </div>
          </section>
        )}
      </article>

      <nav className="night" aria-label="Next project">
        <Link href={`/work/${next.slug}`} className="next-project wrap">
          <span className="label">Next project</span>
          <span className="t-xl" style={{ display: 'block', marginTop: '1rem', maxWidth: '16ch', fontFamily: 'var(--f-display)' }}>{next.client}</span>
        </Link>
      </nav>

      <SunsetCta />
    </>
  );
}
