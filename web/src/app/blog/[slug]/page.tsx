import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, formatDate, getPostBySlug, getPostHtml, getPublishedPosts } from '@/data/blog';
import { capabilityBySlug, site } from '@/data/site';
import { SunsetCta } from '@/components/SunsetCta';

export const revalidate = 3600;
export function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const p = blogPosts.find((x) => x.slug === slug);
  return p
    ? {
        title: { absolute: p.title },
        description: p.metaDescription,
        openGraph: { type: 'article', title: p.title, description: p.metaDescription, publishedTime: p.date, images: p.image ? [p.image] : ['/og.png'] },
      }
    : {};
}

export default async function Post({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  const p = getPostBySlug(slug);
  const html = p ? getPostHtml(slug) : null;
  if (!p || !html) notFound();
  const cap = p.relatedServiceId ? capabilityBySlug(p.relatedServiceId) : undefined;
  const more = getPublishedPosts().filter((x) => x.slug !== slug).slice(0, 2);

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.metaDescription,
    datePublished: p.date,
    image: p.image,
    author: { '@type': 'Organization', name: site.name, url: site.url },
    publisher: { '@id': `${site.url}/#org` },
    mainEntityOfPage: `${site.url}/blog/${p.slug}`,
  };

  return (
    <>
      <article className="paper">
        <header className="page-hero paper">
          <p className="crumbs label"><Link href="/blog">Blog</Link><span aria-hidden="true">/</span><span>{p.pillar}</span></p>
          <h1 className="page-hero__title t-l" style={{ maxWidth: '22ch' }}>{p.title}</h1>
          <p className="label" style={{ marginTop: '1.5rem' }} data-reveal="fade" data-intro data-delay="0.3">
            <time dateTime={p.date}>{formatDate(p.date)}</time> · {site.name}
          </p>
        </header>
        {p.image && (
          <div className="wrap" style={{ marginBottom: 'clamp(2.5rem, 2rem + 3vw, 5rem)' }}>
            <div style={{ aspectRatio: '21 / 9', overflow: 'clip', background: 'var(--paper-2)' }}>
              <Image src={p.image} alt="" width={1600} height={900} sizes="100vw" loading="eager" fetchPriority="high" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        )}
        <div className="wrap section--tight" style={{ paddingTop: 0 }}>
          <div className="prose" style={{ marginInline: 'auto' }} dangerouslySetInnerHTML={{ __html: html }} />
          {cap && (
            <aside className="prose" style={{ marginInline: 'auto', marginTop: '3.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--c-line)' }}>
              <p className="label">From the post to the system</p>
              <p>
                We build this for clients. <Link href={`/${cap.slug}`}>See how our {cap.name.toLowerCase()} work is set up</Link>.
              </p>
            </aside>
          )}
        </div>
      </article>

      {more.length > 0 && (
        <section className="paper paper-2 section--tight" aria-labelledby="more-title">
          <div className="wrap">
            <h2 id="more-title" className="label" style={{ marginBottom: '1.25rem' }}>Keep reading</h2>
            <ul className="post-list">
              {more.map((m) => (
                <li className="post-row" key={m.slug}>
                  <Link href={`/blog/${m.slug}`}>
                    <span className="label">{formatDate(m.date)}</span>
                    <span className="post-row__title">{m.title}</span>
                    <span className="muted" style={{ fontSize: 'var(--t-s)' }}>{m.pillar}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <SunsetCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    </>
  );
}
