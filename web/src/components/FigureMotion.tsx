'use client';
import { gsap } from 'gsap';
import { usePage } from '@/engine/next';
import { prefersReducedMotion } from '@/engine';

/** Wires flow toward the calendar while the figure is on screen (paused off screen). */
export function FigureMotion({ selector = '.layer__fig' }: { selector?: string }) {
  usePage(() => {
    const fig = document.querySelector<SVGSVGElement>(selector);
    if (!fig || prefersReducedMotion()) return;
    const wires = fig.querySelectorAll('[data-wire]');
    const ring = fig.querySelector('[data-core-ring]');
    const flow = gsap.timeline({ paused: true, repeat: -1 });
    flow.fromTo(wires, { strokeDashoffset: 28 }, { strokeDashoffset: 0, duration: 1.2, ease: 'none' }, 0);
    if (ring) gsap.to(ring, { rotation: 360, svgOrigin: '392 200', duration: 40, ease: 'none', repeat: -1 });
    gsap.from(fig.querySelectorAll('.node, .core, .out'), {
      autoAlpha: 0, y: 16, duration: 1, stagger: 0.08, ease: 'expo.out',
      scrollTrigger: { trigger: fig, start: 'top 80%', once: true },
    });
    gsap.timeline({
      scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? flow.play() : flow.pause()) },
    });
  });
  return null;
}
