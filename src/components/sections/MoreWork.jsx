import { useEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { gsap, prefersReducedMotion } from '../../lib/gsap';
import ProjectCard from '../ui/ProjectCard';
import Reveal from '../ui/Reveal';

export default function MoreWork() {
  const { t, isRtl } = useLanguage();
  const copy = t.moreWork;
  const projects = t.projects.filter((project) => !project.featured);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const section = sectionRef.current;
    if (!section) return undefined;

    const sign = isRtl ? -1 : 1;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-more-drift]').forEach((card) => {
        const dir = (card.dataset.moreDrift === 'a' ? 1 : -1) * sign;

        gsap.fromTo(
          card,
          { x: -9 * dir },
          {
            x: 9 * dir,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, [isRtl]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="more-work-heading"
      className="overflow-x-clip pb-20 sm:pb-24 lg:pb-32"
    >
      <div className="shell">
        <Reveal
          x={48}
          className="flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2
              id="more-work-heading"
              className="mt-3 text-3xl font-semibold tracking-tightest sm:text-4xl"
            >
              {copy.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">{copy.description}</p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={(index % 3) * 0.05}
              x={index % 2 === 0 ? -28 : 28}
              y={18}
              className="h-full"
            >
              <div data-more-drift={index % 2 === 0 ? 'a' : 'b'} className="h-full">
                <ProjectCard project={project} index={index} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
