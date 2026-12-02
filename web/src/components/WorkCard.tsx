import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/data/site';

export function WorkCard({ p, sizes = '(max-width: 767px) 100vw, 60vw', eager = false }: { p: Project; sizes?: string; eager?: boolean }) {
  return (
    <article className="work-card" data-reveal="up">
      <Link href={`/work/${p.slug}`}>
        <span className="work-card__media" style={{ display: 'block' }}>
          {p.cover ? (
            <Image src={p.cover.src} alt={p.cover.alt} width={1440} height={900} sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
          ) : (
            <span className="type-cover" aria-hidden="true">
              <span>
                <span className="type-cover__stat" style={{ display: 'block' }}>{p.stat?.value}</span>
                <span className="type-cover__label mono" style={{ display: 'block' }}>{p.stat?.label}</span>
              </span>
            </span>
          )}
        </span>
        <span className="work-card__meta label" style={{ marginTop: '1.1rem' }}>
          <span>{p.client}</span>
          <span>{p.services.join(' · ')}</span>
        </span>
        <span className="work-card__title" style={{ display: 'block', marginTop: '0.5rem' }}>{p.title}</span>
      </Link>
    </article>
  );
}
