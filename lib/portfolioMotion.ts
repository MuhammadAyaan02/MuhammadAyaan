import { useEffect, useRef } from 'react';

export function useHeroMotion() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      hero.removeAttribute('data-pointer-active');
      hero.style.removeProperty('--hero-rx');
      hero.style.removeProperty('--hero-ry');
      hero.style.removeProperty('--hero-shift-x');
      hero.style.removeProperty('--hero-shift-y');
      hero.style.removeProperty('--hero-light-x');
      hero.style.removeProperty('--hero-light-y');
    };

    const update = () => {
      frame = 0;
      const bounds = hero.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (pointerX - bounds.left) / bounds.width));
      const y = Math.min(1, Math.max(0, (pointerY - bounds.top) / bounds.height));
      hero.style.setProperty('--hero-light-x', `${x * 100}%`);
      hero.style.setProperty('--hero-light-y', `${y * 100}%`);
      hero.style.setProperty('--hero-rx', `${(0.5 - y) * 12}deg`);
      hero.style.setProperty('--hero-ry', `${(x - 0.5) * 18}deg`);
      hero.style.setProperty('--hero-shift-x', `${(x - 0.5) * 24}px`);
      hero.style.setProperty('--hero-shift-y', `${(y - 0.5) * 18}px`);
      hero.setAttribute('data-pointer-active', '');
    };

    const handlePointer = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType === 'touch') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };

    hero.addEventListener('pointermove', handlePointer, { passive: true });
    hero.addEventListener('pointerleave', reset);
    finePointer.addEventListener('change', reset);
    return () => {
      reset();
      hero.removeEventListener('pointermove', handlePointer);
      hero.removeEventListener('pointerleave', reset);
      finePointer.removeEventListener('change', reset);
    };
  }, []);

  return heroRef;
}

export function useSectionReveals() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || typeof IntersectionObserver === 'undefined') return;

    const targets = main.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-revealed', '');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.12 });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return mainRef;
}
