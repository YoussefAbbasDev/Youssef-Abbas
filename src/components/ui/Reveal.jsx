import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { prefersReducedMotion } from '../../lib/gsap';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * Lightweight scroll reveal: one IntersectionObserver per element and a CSS
 * transition on opacity/transform. Replaces per-element GSAP ScrollTriggers,
 * which were the main source of forced reflow and long tasks on first load.
 */
export default function Reveal({
  children,
  className = '',
  x = 0,
  y = 28,
  delay = 0,
  duration = 0.9,
  as: Tag = 'div',
}) {
  const ref = useRef(null);
  const { isRtl } = useLanguage();

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const dx = isRtl ? -x : x;
    el.style.opacity = '0';
    el.style.transform = `translate3d(${dx}px, ${y}px, 0)`;
    el.style.willChange = 'opacity, transform';

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        frame = requestAnimationFrame(() => {
          el.style.transition = `opacity ${duration}s ${EASE} ${delay}s, transform ${duration}s ${EASE} ${delay}s`;
          el.style.opacity = '1';
          el.style.transform = 'translate3d(0, 0, 0)';
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    );

    observer.observe(el);

    const clear = () => {
      el.style.willChange = '';
    };
    el.addEventListener('transitionend', clear, { once: true });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener('transitionend', clear);
    };
  }, [x, y, delay, duration, isRtl]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
