import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

export default function Marquee({ items }) {
  const driftRef = useRef(null);
  const row = [...items, ...items, ...items, ...items];

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const el = driftRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { xPercent: 0 },
        {
          xPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="marquee relative border-y border-line py-4 sm:py-5"
      aria-hidden="true"
    >
      <div ref={driftRef} className="will-change-transform">
        <div className="marquee-track flex w-max items-center gap-8 sm:gap-12">
          {row.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.28em] text-muted sm:gap-12 sm:text-xs"
            >
              {item}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
