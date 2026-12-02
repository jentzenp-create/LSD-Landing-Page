'use client';
import Script from 'next/script';

/** GoHighLevel booking calendar or form, embedded so leads land in the same GHL workflows. */
export function GhlEmbed({ src, id, title, height }: { src: string; id: string; title: string; height: number }) {
  return (
    <div className="embed" data-lenis-prevent>
      <iframe
        src={src}
        id={id}
        title={title}
        style={{ height }}
        loading="lazy"
        scrolling="no"
        data-layout="{'id':'INLINE'}"
      />
      {/* GHL's resize helper: grows the iframe to fit its content */}
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />
    </div>
  );
}
