'use client';

import { useEffect } from 'react';

export default function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !window.matchMedia) return;

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (typeof motion.addEventListener !== 'function') return;
    const animations = new Map<Element, Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        observer.unobserve(entry.target);
        if (!motion.matches || entry.target.matches(':focus-within') ||
            !(entry.target instanceof HTMLElement) || typeof entry.target.animate !== 'function') continue;

        const animation = entry.target.animate(
          [{ transform: 'translateY(28px)' }, { transform: 'translateY(0)' }],
          { duration: 950, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
        animations.set(entry.target, animation);
        animation.onfinish = animation.oncancel = () => animations.delete(entry.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    const cancelAnimations = () => {
      if (!motion.matches) animations.forEach((animation) => animation.cancel());
    };
    const cancelForFocus = (event: FocusEvent) => {
      if (event.target instanceof Element) {
        const container = event.target.closest('[data-scroll-reveal]');
        if (container) animations.get(container)?.cancel();
      }
    };

    document.querySelectorAll('main [data-scroll-reveal]').forEach((element) => observer.observe(element));
    motion.addEventListener('change', cancelAnimations);
    document.addEventListener('focusin', cancelForFocus);

    return () => {
      observer.disconnect();
      motion.removeEventListener('change', cancelAnimations);
      document.removeEventListener('focusin', cancelForFocus);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return null;
}
