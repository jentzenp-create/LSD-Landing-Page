import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { capabilities, capabilityBySlug, photos, projectBySlug, type Capability } from '@/data/site';
import { blogPosts } from '@/data/blog';
import { Arrow, SunMark } from './SunMark';
import { WorkCard } from './WorkCard';
import { SunsetCta } from './SunsetCta';
import { AgentFigure } from './AgentFigure';
import { FigureMotion } from './FigureMotion';

export function capabilityMetadata(slug: Capability['slug']): Metadata {
  const c = capabilityBySlug(slug)!;
  return { title: c.title, description: c.description };
}

export function CapabilityPage({ slug }: { slug: Capability['slug'] }) {
  const c = capabilityBySlug(slug)!;
  const proof = c.proof ? projectBySlug(c.proof) : undefined;
  const post = c.post ? blogPosts.find((p) => p.slug === c.post) : undefined;
  const others = capabilities.filter((x) => x.slug !== slug);
  const isAgents = slug === 'ai-agents';

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <section className="page-hero night" aria-labelledby="page-title">
        <p className="crumbs label"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>{c.name}</span></p>
        <h1 id="page-title" className="page-hero__title t-xl">{c.hero}</h1>
        <p className="page-hero__lede lede" style={{ color: '#d2cdc3', maxWidth: '44ch' }}>{c.lede}</p>
        <div className="btn-row" style={{ marginTop: '2.25rem' }} data-reveal="up" data-intro data-delay="0.45">
          <Link href="/contact" className="btn">Book a call <Arrow className="arrow" /></Link>
          {proof && <Link href={`/work/${proof.slug}`} className="btn btn--ghost">See it in a project</Link>}
        </div>
      </section>

      <section className="paper section" aria-labelledby="problem-title">
        <div className="wrap cap-problem">
          <h2 id="problem-title" className="t-l" data-split="lines">{c.problem.heading}</h2>
          <p className="lede" data-reveal="fade">{c.problem.body}</p>
        </div>
      </section>

      <figure className="paper photo-band" data-reveal="clip">
        <Image src={photos[slug].src} alt={photos[slug].alt} width={1584} height={672} sizes="100vw" />
      </figure>

      <section className="paper section--tight" aria-labelledby="parts-title" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 id="parts-title" className="label" style={{ marginBottom: '1.25rem' }}>What we set up</h2>
          <ul className="parts">
            {c.parts.map((p) => (
              <li key={p.name} data-reveal="up">
                <h3>{p.name}</h3>
                <p className="muted prose-w">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="night section--tight" aria-labelledby="agent-title">
        {isAgents ? (
          <div className="wrap layer">
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <h2 id="agent-title" className="t-l" data-split="lines">How it fits together</h2>
              <p className="lede" data-reveal="fade">{c.agent}</p>
            </div>
            <div data-reveal="fade"><AgentFigure /></div>
            <FigureMotion />
          </div>
        ) : (
          <div className="wrap agent-band">
            <SunMark className="agent-band__mark" />
            <div style={{ display: 'grid', gap: '1rem', maxWidth: '52rem' }}>
              <h2 id="agent-title" className="label">Where the AI agent comes in</h2>
              <p className="t-m display" data-split="lines">{c.agent}</p>
              <p><Link href="/ai-agents" className="inline-link inline-link--solo">How our AI agents work</Link></p>
            </div>
          </div>
        )}
      </section>

      {proof && (
        <section className="paper section" aria-labelledby="proof-title">
          <div className="wrap" style={{ display: 'grid', gap: '2rem' }}>
            <h2 id="proof-title" className="label">In practice</h2>
            <div className="work-feature">
              <WorkCard p={proof} />
            </div>
          </div>
        </section>
      )}

      <section className="paper section--tight" aria-labelledby="faq-title" style={proof ? { paddingTop: 0 } : undefined}>
        <div className="wrap grid">
          <h2 id="faq-title" className="t-l faq-head">Questions</h2>
          <div className="faq faq-body">
            {c.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<span className="pm" aria-hidden="true">+</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          {post && (
            <p className="faq-more">
              <span className="label">Read more</span>
              <br />
              <Link href={`/blog/${post.slug}`} className="inline-link t-m" style={{ fontFamily: 'var(--f-display)' }}>{post.title}</Link>
            </p>
          )}
        </div>
      </section>

      <section className="paper paper-2 section--tight" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title" className="label" style={{ marginBottom: '1.25rem' }}>The rest of the system</h2>
          <ul className="cap-index">
            {others.map((o) => (
              <li className="cap-row" key={o.slug}>
                <Link href={`/${o.slug}`}>
                  <span className="cap-row__dot" aria-hidden="true" />
                  <span className="cap-row__name">{o.name}</span>
                  <span className="cap-row__line">{o.line}</span>
                  <Arrow className="cap-row__arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SunsetCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, '\\u003c') }} />
    </>
  );
}
