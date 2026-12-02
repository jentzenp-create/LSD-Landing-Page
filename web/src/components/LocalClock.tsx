'use client';
import { useEffect, useState } from 'react';
import { site } from '@/data/site';
import { sunTimes } from '@/lib/sun';

const fmt = (d: Date, withZone = false) =>
  d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: site.geo.tz, ...(withZone ? { timeZoneName: 'short' } : {}) });

/** Lake Tahoe time plus today's sunrise and sunset. Renders a stable shell on the server. */
export function LocalClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  const t = now ? sunTimes(now, site.geo.lat, site.geo.lng) : null;
  return (
    <div>
      <p className="footer__clock" aria-live="off">{now ? fmt(now, true) : ' '}</p>
      <p className="mono" style={{ marginTop: '0.9rem', color: '#a8a49b' }}>
        {t ? <>Sunrise {fmt(t.rise)} · Sunset {fmt(t.set)}</> : ' '}
      </p>
    </div>
  );
}
