import Link from 'next/link';
import Image from 'next/image';
import { capabilities, photos, process, projects, site, testimonials } from '@/data/site';
import { getPublishedPosts, formatDate } from '@/data/blog';
import { SunMark, Arrow } from '@/components/SunMark';
import { HeroMeta } from '@/components/HeroMeta';
import { AgentFigure } from '@/components/AgentFigure';
import { FigureMotion } from '@/components/FigureMotion';
import { WorkCard } from '@/components/WorkCard';
import { SunsetCta } from '@/components/SunsetCta';

const headline = ['AI growth', 'systems for', 'small business.'];

export default function Home() {
  const three = capabilities.filter((c) => c.slug !== 'ai-agents');
  const featured = ['american-highland-roofing', 'needmedicareplan', 'louisville-hvac-pros'].map((s) => projects.find((p) => p.slug === s)!);
  const posts = getPublishedPosts().slice(0, 3);
  const quote = testimonials[1];

  return (
    <>
      {/* 1. Hero: the sun sits where it is for the visitor right now */}
      <section className="hero night" aria-labelledby="hero-title">
        <div className="hero__sky" aria-hidden="true">
          <div className="hero__sun">
            <div className="hero__sun-inner" style={{ width: '100%', height: '100%', position: 'relative' }}>
              <div className="hero__glow" />
              <SunMark />
            </div>
          </div>
          <div className="hero__horizon" />
        </div>
        <p className="hero__meta mono" data-hero-fade>
          <HeroMeta />
          <span>{site.city}, {site.region} · since {site.since}</span>
        </p>
        <div className="hero__body">
          <h1 id="hero-title" className="hero__title t-mega hang">
            {headline.map((l) => (
              <span className="line" key={l}><span className="line__in">{l}</span></span>
            ))}
          </h1>
          <div className="hero__foot">
            <p className="hero__lede" data-hero-fade>
              We build the SEO, cold email and websites that bring customers in, then put AI agents to work so every lead gets an answer.
            </p>
            <div className="btn-row" data-hero-fade>
              <Link href="/contact" className="btn">Book a call <Arrow className="arrow" /></Link>
              <Link href="/work" className="btn btn--ghost">See the work</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Statement */}
      <section className="paper section" aria-labelledby="statement-title">
        <div className="wrap grid">
          <h2 id="statement-title" className="statement__text t-l" data-split="lines">
            Most small businesses do not have a marketing problem. They have a follow-up problem.
          </h2>
          <div className="statement__aside">
            <p className="lede" data-reveal="fade">
              The phone rings during a job. A form comes in at 9 PM. A prospect replies on Saturday. By Monday, they hired someone else.
            </p>
            <p className="muted" data-reveal="fade" data-delay="0.1">
              So we build both halves: the channels that start conversations, and the agents that make sure none of them go quiet.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Capability index */}
      <section className="paper section--tight" aria-labelledby="cap-title" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: '1rem', marginBottom: '2rem' }}>
            <h2 id="cap-title" className="t-m display">Three ways in</h2>
            <p className="label">Each one is a page of detail</p>
          </div>
          <ul className="cap-index">
            {three.map((c) => (
              <li className="cap-row" key={c.slug} data-reveal="up">
                <Link href={`/${c.slug}`}>
                  <span className="cap-row__dot" aria-hidden="true" />
                  <span className="cap-row__name">{c.name}</span>
                  <span className="cap-row__line">{c.line}</span>
                  <Arrow className="cap-row__arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. The agent layer */}
      <section className="night section" aria-labelledby="layer-title">
        <div className="wrap layer">
          <div style={{ display: 'grid', gap: '1.5rem', alignContent: 'start' }}>
            <p className="label">And one layer through all of it</p>
            <h2 id="layer-title" className="t-xl" data-split="lines">AI agents</h2>
            <p className="lede" data-reveal="fade">
              Every channel creates conversations. Agents answer them in seconds, in your voice, qualify the lead and put the appointment on your calendar.
            </p>
            <p className="muted" data-reveal="fade">
              They also ask happy customers for reviews, chase quotes and keep your CRM up to date. A person on our team steps in on anything that needs judgment.
            </p>
            <div className="btn-row" data-reveal="up">
              <Link href="/ai-agents" className="btn btn--ghost">How agents work <Arrow className="arrow" /></Link>
            </div>
          </div>
          <div data-reveal="fade">
            <AgentFigure />
          </div>
        </div>
        <FigureMotion />
      </section>

      <figure className="paper photo-band" data-reveal="clip">
        <Image src={photos.home.src} alt={photos.home.alt} width={1584} height={672} sizes="100vw" />
      </figure>

      {/* 5. Work */}
      <section className="paper section" aria-labelledby="work-title">
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: '1rem', marginBottom: 'clamp(2.5rem, 1.5rem + 4vw, 5rem)', flexWrap: 'wrap' }}>
            <h2 id="work-title" className="t-xl" data-split="lines">Work that ships</h2>
            <Link href="/work" className="btn btn--dark">All work <Arrow className="arrow" /></Link>
          </div>
          <div className="work-feature">
            {featured.map((p, i) => (
              <WorkCard key={p.slug} p={p} sizes={i === 0 ? '(max-width: 767px) 100vw, 58vw' : '(max-width: 767px) 100vw, 34vw'} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Proof */}
      <section className="night section" aria-labelledby="proof-title">
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(3rem, 2rem + 5vw, 7rem)' }}>
          <h2 id="proof-title" className="sr-only">Results</h2>
          <div className="stats">
            <div className="stat" data-reveal="up">
              <p className="stat__value">2x</p>
              <p className="lede">Revenue for Louisville HVAC Pros, our longest-running client, since we started together in 2022.</p>
            </div>
            <div className="stat" data-reveal="up" data-delay="0.1">
              <p className="stat__value">2.96%</p>
              <p className="lede">Reply rate on a recent cold email campaign: about 12,000 sends and 8 sales opportunities in under three weeks.</p>
            </div>
          </div>
          <figure className="quote" style={{ gridColumn: '1 / -1', maxWidth: '52rem' }} data-reveal="up">
            <blockquote className={quote.placeholder ? 'ph' : undefined}>“{quote.quote}”</blockquote>
            <figcaption>
              <span>{quote.name ?? quote.company}</span>
              <span className="label">{quote.name ? `${quote.role}, ${quote.company}` : quote.role}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 7. How we work */}
      <section className="paper section" aria-labelledby="how-title">
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(2.5rem, 2rem + 3vw, 4.5rem)' }}>
          <h2 id="how-title" className="t-l" style={{ maxWidth: '18ch' }} data-split="lines">Three steps, then we keep going.</h2>
          <ol className="steps">
            {process.map((s, i) => (
              <li className="step" key={s.name} data-reveal="up" data-delay={String(i * 0.08)}>
                <span className="label">Step {i + 1}</span>
                <h3>{s.name}</h3>
                <p className="muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Writing */}
      {posts.length > 0 && (
        <section className="paper paper-2 section--tight" aria-labelledby="blog-title">
          <div className="wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <h2 id="blog-title" className="t-m display">Field notes</h2>
              <Link href="/blog" className="rise-link"><span>All posts</span></Link>
            </div>
            <ul className="post-list">
              {posts.map((p) => (
                <li className="post-row" key={p.slug}>
                  <Link href={`/blog/${p.slug}`}>
                    <span className="label">{formatDate(p.date)}</span>
                    <span className="post-row__title">{p.title}</span>
                    <span className="muted" style={{ fontSize: 'var(--t-s)' }}>{p.pillar}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <SunsetCta />
    </>
  );
}
