import type { Project } from '@/data/site';

type Chart = NonNullable<Project['chart']>;

const money = (n: number) => `$${n.toLocaleString('en-US')}`;
const short = (n: number) => (n >= 1000 ? `$${Math.round(n / 1000)}K` : money(n));

/** Monthly bars that rise from a shared baseline (the horizon). Server-rendered; a real table backs it for screen readers. */
export function RevenueChart({ chart }: { chart: Chart }) {
  const max = Math.max(...chart.points.map((p) => p.value));
  const total = chart.points.reduce((s, p) => s + p.value, 0);
  const jobs = chart.points.reduce((s, p) => s + p.jobs, 0);
  const top = Math.ceil(max / 25000) * 25000;
  const ticks = Array.from({ length: Math.floor(top / 50000) }, (_, i) => (i + 1) * 50000);

  return (
    <figure className="rev">
      <div className="rev__head">
        <p className="label">{chart.title}</p>
        <p className="rev__total">
          <span className="stat__value">{short(total)}</span>
          <span className="mono">invoiced · {jobs} jobs</span>
        </p>
      </div>
      <div className="rev__plot" aria-hidden="true">
        {ticks.map((t) => (
          <span key={t} className="rev__tick mono" style={{ bottom: `${(t / top) * 100}%` }}>{short(t)}</span>
        ))}
        <ol className="rev__bars">
          {chart.points.map((p, i) => (
            <li key={p.label} className={p.value === max ? 'is-peak' : undefined}>
              <span className="rev__bar" style={{ height: `${(p.value / top) * 100}%`, animationDelay: `${i * 45}ms` }}>
                <span className="rev__val mono">{short(p.value)}</span>
              </span>
              <span className="rev__month mono">{p.label}</span>
            </li>
          ))}
        </ol>
      </div>
      <table className="sr-only">
        <caption>{chart.title}</caption>
        <thead><tr><th scope="col">Month</th><th scope="col">Revenue</th><th scope="col">Jobs</th></tr></thead>
        <tbody>
          {chart.points.map((p) => (
            <tr key={p.label}><th scope="row">{p.label}</th><td>{money(p.value)}</td><td>{p.jobs}</td></tr>
          ))}
        </tbody>
      </table>
      <figcaption className="muted">{chart.caption}</figcaption>
    </figure>
  );
}
