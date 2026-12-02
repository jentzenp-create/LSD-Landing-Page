import type { Metadata } from 'next';
import { projects, testimonials } from '@/data/site';
import { WorkCard } from '@/components/WorkCard';
import { SunsetCta } from '@/components/SunsetCta';

export const metadata: Metadata = {
  title: 'Work and testimonials',
  description: 'Websites, SEO, cold email and AI agent projects by Local Sun Digital, with what our clients say about working with us.',
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero night" aria-labelledby="page-title">
        <p className="label" data-reveal="fade" data-intro>Work</p>
        <h1 id="page-title" className="page-hero__title t-xl" style={{ marginTop: '1.25rem' }}>
          Real businesses, real systems, results we can show you.
        </h1>
      </section>

      <section className="paper section" aria-label="Projects">
        <div className="wrap">
          <div className="work-feature">
            {projects.map((p, i) => (
              <WorkCard key={p.slug} p={p} eager={i === 0} sizes={i % 2 === 0 ? '(max-width: 767px) 100vw, 58vw' : '(max-width: 767px) 100vw, 34vw'} />
            ))}
          </div>
        </div>
      </section>

      <section className="night section" aria-labelledby="words-title">
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(3rem, 2rem + 4vw, 6rem)' }}>
          <h2 id="words-title" className="t-xl" data-split="lines">In their words</h2>
          <div className="quotes">
            {testimonials.map((t) => (
              <figure className="quote" key={t.company} data-reveal="up">
                <blockquote className={t.placeholder ? 'ph' : undefined}>“{t.quote}”</blockquote>
                <figcaption>
                  <span>{t.name ?? t.company}</span>
                  <span className="label">{t.name ? `${t.role}, ${t.company}` : t.role}</span>
                  {t.placeholder && <span className="ph-note" style={{ justifySelf: 'start', marginTop: '0.5rem' }}>Placeholder</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <SunsetCta title="Want to be the next one on this page?" />
    </>
  );
}
