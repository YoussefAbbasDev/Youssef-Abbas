import { useEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

export default function SectionHeading({
  index,
  label,
  title,
  description,
  className = '',
  from = 'left',
}) {
  const ref = useRef(null);
  const { isRtl } = useLanguage();

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    const flip = isRtl ? -1 : 1;
    const dir = (from === 'right' ? 1 : -1) * flip;
    const ctx = gsap.context(() => {
      const trigger = { trigger: el, start: 'top 88%', once: true };

      gsap.from(el.querySelector('[data-heading-eyebrow]'), {
        x: dir * -36,
        autoAlpha: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: trigger,
      });

      gsap.from(el.querySelector('[data-heading-title]'), {
        x: dir * 64,
        y: 22,
        autoAlpha: 0,
        duration: 1.05,
        delay: 0.05,
        ease: 'power3.out',
        scrollTrigger: trigger,
      });

      const copy = el.querySelector('[data-heading-copy]');
      if (copy) {
        gsap.from(copy, {
          x: dir * 44,
          y: 14,
          autoAlpha: 0,
          duration: 0.9,
          delay: 0.14,
          ease: 'power3.out',
          scrollTrigger: trigger,
        });
      }
    }, el);

    return () => ctx.revert();
  }, [from, isRtl]);

  return (
    <div ref={ref} className={className}>
      <div data-heading-eyebrow className="flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-[0.2em] text-accent">{index}</span>
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        <span className="eyebrow">{label}</span>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2
          data-heading-title
          className="text-4xl font-semibold leading-[0.95] tracking-tightest sm:text-5xl lg:col-span-8 lg:text-6xl"
        >
          {title}
        </h2>
        {description ? (
          <p
            data-heading-copy
            className="max-w-md text-[15px] leading-relaxed text-muted lg:col-span-4 lg:pb-1"
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
