import fs from 'node:fs';
import path from 'node:path';
import { renderMarkdown } from '@/lib/markdown';

/** Legal copy carried over verbatim from the GoHighLevel site (same URLs, for SMS/A2P compliance). */
export function LegalPage({ file, title }: { file: string; title: string }) {
  const md = fs.readFileSync(path.join(process.cwd(), 'content', 'legal', file), 'utf8');
  return (
    <>
      <section className="page-hero paper" aria-labelledby="page-title">
        <h1 id="page-title" className="page-hero__title t-l">{title}</h1>
      </section>
      <section className="paper legal section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(md) }} />
        </div>
      </section>
    </>
  );
}
