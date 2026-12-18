'use client';
import { useState } from 'react';

type Props = {
  src: string;
  id: string;
  title: string;
  height: number;
  /** Link text for opening the widget on its own page when the embed does not load. */
  fallback: string;
  /** Wait for a tap before loading. Two GHL widgets at once is too heavy for tablets. */
  openLabel?: string;
};

/** GoHighLevel booking calendar or form, embedded so leads land in the same GHL workflows.
 *  GHL's form_embed.js is left out on purpose: it hides the iframe until a resize message arrives. */
export function GhlEmbed({ src, id, title, height, fallback, openLabel }: Props) {
  const [open, setOpen] = useState(!openLabel);
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      {open ? (
        <div className="embed" data-lenis-prevent>
          <p className="embed__wait label">Loading…</p>
          <iframe src={src} id={id} title={title} style={{ height }} />
        </div>
      ) : (
        <button type="button" className="btn" onClick={() => setOpen(true)}>{openLabel}</button>
      )}
      <a className="inline-link" href={src} target="_blank" rel="noopener">{fallback}</a>
    </div>
  );
}
