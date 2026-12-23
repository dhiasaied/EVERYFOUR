import { useEffect } from 'react';
import gsap from 'gsap';

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Items marked data-rise move up a little as they come into view. Without motion, or without support, they are simply there. */
export function useRise(ref, key) {
  useEffect(() => {
    if (!ref.current || reducedMotion() || !('IntersectionObserver' in window)) return undefined;
    const below = [...ref.current.querySelectorAll('[data-rise]')].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.95);
    if (!below.length) return undefined;
    gsap.set(below, { y: 34, opacity: 0 });
    const io = new IntersectionObserver((list) => {
      const seen = list.filter((e) => e.isIntersecting).map((e) => e.target); if (!seen.length) return;
      seen.forEach((el) => io.unobserve(el)); gsap.to(seen, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.05, clearProps: 'transform,opacity' });
    }, { rootMargin: '0px 0px -6% 0px' });
    below.forEach((el) => io.observe(el));
    return () => { io.disconnect(); gsap.killTweensOf(below); gsap.set(below, { clearProps: 'transform,opacity' }); };
  }, [ref, key]);
}
