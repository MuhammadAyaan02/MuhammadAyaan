import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { scrollToHash } from '../lib/smoothScroll';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#projects' },
  { name: 'Capabilities', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const sections = navLinks.map(({ href }) => ({ href, target: document.getElementById(href.slice(1)) }));
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollPosition = window.scrollY;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const threshold = nav.getBoundingClientRect().height + 28;
      let current = '';
      if (scrollPosition > 0) {
        for (const { href, target } of sections) {
          if (target && target.getBoundingClientRect().top <= threshold) current = href;
        }
      }
      nav.style.setProperty('--page-progress', String(scrollableHeight > 0 ? Math.max(0, Math.min(1, scrollPosition / scrollableHeight)) : 0));
      setActiveHref(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    observer?.observe(document.body);
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (isOpen) firstMobileLinkRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }

      if (event.key === 'Tab' && isOpen && mobileMenuRef.current) {
        const focusable = [...mobileMenuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const closeAtDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };

    desktopQuery.addEventListener('change', closeAtDesktop);
    return () => desktopQuery.removeEventListener('change', closeAtDesktop);
  }, []);

  const closeMenu = () => setIsOpen(false);
  const navigateFromMenu = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setIsOpen(false);
    requestAnimationFrame(() => scrollToHash(href, { updateHistory: true, focusTarget: true }));
  };

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className="editorial-header safe-header fixed inset-x-0 top-0 z-50"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a href="#main-content" aria-label="Muhammad Ayaan, back to top" className="editorial-brand">
            <span className="editorial-mark" aria-hidden="true"><Logo /></span>
            <span>Muhammad Ayaan</span>
          </a>

          <span className="header-availability editorial-label">Available for select projects</span>
          <div className="editorial-nav-items hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => (
              <a key={item.name} href={item.href} className="editorial-nav-link" aria-current={activeHref === item.href ? 'location' : undefined}>
                {item.name}
              </a>
            ))}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 text-inherit lg:hidden"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <div className="page-scroll-progress" aria-hidden="true" />
      </nav>

      {isOpen && (
          <div
            ref={mobileMenuRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="safe-menu fixed inset-0 z-40 flex min-h-dvh flex-col overflow-y-auto bg-[#050505] px-6 pb-6 pt-24 lg:hidden"
          >
            <div className="mx-auto my-auto flex w-full max-w-md flex-col gap-2 py-4 sm:gap-4">
              {navLinks.map((item, index) => (
                <a ref={index === 0 ? firstMobileLinkRef : undefined} key={item.name} href={item.href} onClick={(event) => navigateFromMenu(event, item.href)} aria-current={activeHref === item.href ? 'location' : undefined} className="flex min-h-11 items-center border-b border-white/10 py-2 font-display text-[clamp(1.75rem,8vw,2.25rem)] font-bold uppercase tracking-tight hover:text-neon sm:py-4">
                  {item.name}
                </a>
              ))}
              <a href="mailto:muhammedayaan213@gmail.com?subject=Project%20enquiry" onClick={closeMenu} className="mt-6 rounded-full bg-neon px-6 py-4 text-center font-bold uppercase text-black">
                Discuss a project
              </a>
            </div>
          </div>
      )}
    </>
  );
};

export default Navbar;
