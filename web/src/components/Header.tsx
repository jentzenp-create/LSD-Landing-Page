'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '@/data/site';
import { onScroll } from '@/engine';
import { Arrow } from './SunMark';

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Close the menu on navigation; lock nothing (the panel covers the page).
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setOpen(false); }, [path]);

  // Step aside while reading down, come back on scroll up.
  useEffect(() => {
    let last = 0;
    const off = onScroll(({ y }) => {
      const down = y > last + 4;
      const up = y < last - 4;
      if (down && y > 240) setHidden(true);
      else if (up || y < 240) setHidden(false);
      last = y;
    });
    return () => { off(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? 'page' : undefined);

  return (
    <>
      <header className={`header${hidden && !open ? ' is-hidden' : ''}`}>
        <Link href="/" className="header__logo" aria-label="Local Sun Digital, home">
          <Image src="/brand/logo-light.png" alt="" width={1405} height={427} priority sizes="120px" />
        </Link>
        <nav className="header__nav" aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="rise-link" aria-current={current(n.href)}>
                  <span>{n.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn" aria-current={current('/contact')}>
            Book a call <Arrow className="arrow" />
          </Link>
        </nav>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <span className="menu-btn__bars" aria-hidden="true"><i /><i /></span>
        </button>
      </header>
      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          <ul>
            {[{ href: '/', label: 'Home' }, ...nav, { href: '/contact', label: 'Contact' }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="big" aria-current={n.href === '/' ? (path === '/' ? 'page' : undefined) : current(n.href)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="btn-row">
          <Link href="/contact" className="btn">Book a call <Arrow className="arrow" /></Link>
        </div>
      </div>
    </>
  );
}
