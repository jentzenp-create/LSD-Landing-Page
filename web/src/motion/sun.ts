// THE DRIVER. One input (the visitor's local hour, nudged by scroll in the hero) mapped to every
// visual that carries the concept: the hero sun position, the sky glow, the light raking across the
// headline, and the glow behind every inner-page hero. All on the GSAP ticker; off under reduced motion
// except the static position, which is the concept itself.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, prefersReducedMotion, ease } from '@/engine';
import { sunForHour } from '@/lib/sun';

gsap.registerPlugin(ScrollTrigger);

const state = { x: 0.35, alt: 0.75, rise: 0 };

function localHour() {
  // QA hook: ?hour=21 previews the site at any time of day.
  const q = new URLSearchParams(location.search).get('hour');
  if (q !== null && !Number.isNaN(Number(q))) return Math.max(0, Math.min(23.99, Number(q)));
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
}

function write() {
  const s = document.documentElement.style;
  s.setProperty('--sun-x', state.x.toFixed(4));
  s.setProperty('--sun-alt', state.alt.toFixed(4));
  s.setProperty('--sun-rise', state.rise.toFixed(4));
}

function setFromClock() {
  const h = localHour();
  const sun = sunForHour(h);
  state.x = sun.x;
  state.alt = sun.altitude;
  document.documentElement.dataset.daylight = sun.up ? 'up' : 'down';
  document.documentElement.dataset.hour = String(Math.floor(h));
  write();
}

export function initSun() {
  setFromClock();
  // The real sun moves slowly; re-read the clock every minute.
  const tick = () => { setFromClock(); gsap.delayedCall(60, tick); };
  gsap.delayedCall(60, tick);

  onPage(({ intro }) => {
    const hero = document.querySelector<HTMLElement>('.hero');
    if (!hero) return;
    const sunEl = hero.querySelector<HTMLElement>('.hero__sun');
    const inner = hero.querySelector<HTMLElement>('.hero__sun-inner');
    const glow = hero.querySelector<HTMLElement>('.hero__glow');
    const rays = hero.querySelector<SVGGElement>('[data-sun-rays]');
    const lines = [...hero.querySelectorAll<HTMLElement>('.line__in')];
    const reduced = prefersReducedMotion();

    // Light raking across the headline: each line is lit from the sun's real position on screen.
    const light = () => {
      if (!sunEl) return;
      const r = sunEl.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const radius = Math.max(r.width * 3.4, 520);
      for (const l of lines) {
        const b = l.getBoundingClientRect();
        l.style.setProperty('--lx', `${(cx - b.left).toFixed(1)}px`);
        l.style.setProperty('--ly', `${(cy - b.top).toFixed(1)}px`);
        l.style.setProperty('--lr', `${radius.toFixed(0)}px`);
      }
    };

    if (reduced) {
      light();
      const onResize = () => light();
      addEventListener('resize', onResize);
      return () => removeEventListener('resize', onResize);
    }

    // Rise: scrolling through the hero lifts the sun a little further (scrubbed, reversible).
    gsap.to(state, {
      rise: 1,
      ease: 'none',
      onUpdate: write,
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
    });

    // Idle: the rays turn and the glow breathes while the visitor does nothing.
    const idle = gsap.timeline({ paused: true });
    if (rays) idle.to(rays, { rotation: 360, svgOrigin: '100 100', duration: 120, ease: 'none', repeat: -1 }, 0);
    if (glow) idle.to(glow, { scale: 1.08, opacity: 0.85, duration: 4.5, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0);
    ScrollTrigger.create({
      trigger: hero, start: 'top bottom', end: 'bottom top',
      onToggle: (self) => (self.isActive ? idle.play() : idle.pause()),
    });

    // Relight only when the sun or the lines actually move (scroll, intro, resize), not every frame:
    // measuring every tick cost half the frame budget on a throttled phone.
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(hero);
    let dirty = true;
    const offScroll = onScroll(() => { dirty = true; });
    const onResize = () => { dirty = true; };
    addEventListener('resize', onResize);
    const onTick = () => { if (visible && dirty) { dirty = false; light(); } };
    gsap.ticker.add(onTick);

    // Intro: the sun clears the horizon, then the headline rises line by line (relit as it moves).
    const relight = () => { dirty = true; };
    if (inner) intro.from(inner, { yPercent: 70, autoAlpha: 0, duration: 1.8, ease: ease.out, onUpdate: relight }, 0);
    intro.from(lines, { yPercent: 130, duration: 1.25, stagger: 0.07, ease: ease.out, onUpdate: relight }, 0.15);
    intro.from(hero.querySelectorAll('[data-hero-fade]'), { y: 18, autoAlpha: 0, duration: 1, stagger: 0.06, ease: ease.out }, 0.55);

    return () => {
      gsap.ticker.remove(onTick);
      offScroll();
      removeEventListener('resize', onResize);
      io.disconnect();
      idle.kill();
      state.rise = 0;
      write();
    };
  });
}
