import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { prefersReducedMotion } from '../../lib/gsap';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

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

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const flip = isRtl ? -1 : 1;
    const dir = (from === 'right' ? 1 : -1) * flip;
    const parts = [
      {
        node: el.querySelector('[data-heading-eyebrow]'),
        dx: dir * -36,
        y: 0,
        delay: 0,
        duration: 0.75,
      },
      {
        node: el.querySelector('[data-heading-title]'),
        dx: dir * 64,
        y: 22,
        delay: 0.05,
        duration: 1.05,
      },
      {
        node: el.querySelector('[data-heading-copy]'),
        dx: dir * 44,
        y: 14,
        delay: 0.14,
        duration: 0.9,
      },
    ].filter((part) => part.node);

    parts.forEach(({ node, dx, y }) => {
      node.style.opacity = '0';
      node.style.transform = `translate3d(${dx}px, ${y}px, 0)`;
      node.style.willChange = 'opacity, transform';
    });

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        frame = requestAnimationFrame(() => {
          parts.forEach(({ node, delay, duration }) => {
            node.style.transition = `opacity ${duration}s ${EASE} ${delay}s, transform ${duration}s ${EASE} ${delay}s`;
            node.style.opacity = '1';
            node.style.transform = 'translate3d(0, 0, 0)';
          });
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    );

    observer.observe(el);

    const clear = (event) => {
      if (event.target?.style) event.target.style.willChange = '';
    };
    el.addEventListener('transitionend', clear);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener('transitionend', clear);
    };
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
