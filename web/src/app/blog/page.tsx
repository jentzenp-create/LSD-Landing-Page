import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { formatDate, getPublishedPosts } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Blog: AI, SEO and follow-up for local businesses',
  description: 'Plain-English guides on AI agents, AI-powered SEO, cold email and automation for owners of local and service businesses.',
};

export const revalidate = 3600; // scheduled posts appear on their date

export default function Blog() {
  const posts = getPublishedPosts();
  return (
    <>
      <section className="page-hero paper" aria-labelledby="page-title">
        <p className="label" data-reveal="fade" data-intro>Blog</p>
        <h1 id="page-title" className="page-hero__title t-xl" style={{ marginTop: '1.25rem' }}>
          Field notes on AI, search and follow-up.
        </h1>
      </section>
      <section className="paper section--tight" aria-label="Posts" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ul className="post-list">
            {posts.map((p, i) => (
              <li className="post-row" key={p.slug} data-reveal="up">
                <Link href={`/blog/${p.slug}`}>
                  <span className="label">{formatDate(p.date)}<br />{p.pillar}</span>
                  <span style={{ display: 'grid', gap: '0.75rem' }}>
                    <span className="post-row__title">{p.title}</span>
                    <span className="muted prose-w">{p.excerpt}</span>
                  </span>
                  {p.image && (
                    <span className="post-row__img">
                      <Image src={p.image} alt="" width={800} height={500} sizes="(max-width: 767px) 100vw, 24vw" loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} />
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
