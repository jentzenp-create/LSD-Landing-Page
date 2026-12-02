'use client';
import { useEffect, useState } from 'react';
import { describeSun } from '@/lib/sun';

/** "9:41 AM where you are. Morning light." The visitor's own hour is the concept's input. */
export function HeroMeta() {
  const [text, setText] = useState<{ time: string; sky: string } | null>(null);
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(location.search).get('hour');
      const d = new Date();
      if (q !== null && !Number.isNaN(Number(q))) d.setHours(Math.floor(Number(q)), Math.round((Number(q) % 1) * 60));
      const hour = d.getHours() + d.getMinutes() / 60;
      setText({ time: d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }), sky: describeSun(hour) });
    };
    read();
    const id = setInterval(read, 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span>
      {text ? (
        <>
          <b>{text.time}</b> where you are. {text.sky}
        </>
      ) : (
        ' '
      )}
    </span>
  );
}
