import Link from 'next/link';
import { Arrow } from './SunMark';

/** End-of-page call to action: the day ends on the calendar. */
export function SunsetCta({
  title = 'Pick a time. We will bring a plan.',
  lede = 'A 30-minute call about where your leads come from, where they slip away and what we would build first. No pitch deck.',
}: { title?: string; lede?: string }) {
  return (
    <section className="sunset night" aria-labelledby="cta-title">
      <div className="wrap">
        <h2 id="cta-title" className="sunset__title t-xl" data-split="lines">{title}</h2>
        <p className="sunset__lede lede" data-reveal="fade">{lede}</p>
        <div className="btn-row" style={{ justifyContent: 'center' }} data-reveal="up">
          <Link href="/contact" className="btn">Book a call <Arrow className="arrow" /></Link>
          <Link href="/work" className="btn btn--ghost">See the work</Link>
        </div>
      </div>
      <div className="sunset__sun" aria-hidden="true" />
      <div className="sunset__line" aria-hidden="true" />
    </section>
  );
}
