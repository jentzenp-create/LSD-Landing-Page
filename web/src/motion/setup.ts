// Global motion for Local Sun Digital. Runs once on the client before the first page initializes.
import { gsap } from 'gsap';
import { ease, setTransition } from '@/engine';
import { initSun } from './sun';

export function setupMotion() {
  // Page transition: a night panel rises with a gold horizon line on its leading edge,
  // then keeps rising off the top to reveal the new page.
  setTransition({
    leave: (c) =>
      gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(c.querySelector('.curtain__panel'), { yPercent: 101 }, { yPercent: 0, duration: 0.75, ease: ease.inOut }),
    enter: (c) =>
      gsap.timeline()
        .to(c.querySelector('.curtain__panel'), { yPercent: -101, duration: 0.85, ease: ease.inOut })
        .set(c, { autoAlpha: 0 }),
  });
  initSun();
}
