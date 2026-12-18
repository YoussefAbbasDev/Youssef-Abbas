import { useEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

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

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        x: isRtl ? -x : x,
        y,
        autoAlpha: 0,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [x, y, delay, duration, isRtl]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
