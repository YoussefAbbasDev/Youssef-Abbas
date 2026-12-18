import { useEffect, useRef } from 'react';
import { ArrowUpRight, Lock, Trophy } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { gsap, prefersReducedMotion } from '../../lib/gsap';
import SectionHeading from '../ui/SectionHeading';
import SmartImage from '../ui/SmartImage';
import Reveal from '../ui/Reveal';

const host = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

function FeaturedProject({ project, index }) {
  const { t } = useLanguage();
  const copy = t.work;
  const reverse = index % 2 === 1;

  return (
    <Reveal
      as="article"
      x={reverse ? 60 : -60}
      y={22}
      className="group grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
    >
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        <a
          data-work-frame
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.openLiveAria(project.title)}
          className="block overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_80px_-40px_rgba(0,0,0,0.5)] transition-colors duration-500 hover:border-accent/60"
        >
          <div className="flex items-center gap-2 border-b border-line bg-paper/80 px-4 py-2.5">
            <span className="h-2 w-2 rounded-full bg-line" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-line" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-accent/60" aria-hidden="true" />
            <span
              dir="ltr"
              className="ms-3 truncate font-mono text-[10px] tracking-wide text-muted"
            >
              {host(project.demoUrl)}
            </span>
            <ArrowUpRight
              className="ms-auto h-3.5 w-3.5 text-muted transition-colors group-hover:text-accent rtl:-scale-x-100"
              aria-hidden="true"
            />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-line/20">
            <SmartImage
              data-work-image
              src={project.image}
              alt={project.imageAlt}
              className="h-full w-full scale-[1.1] object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
        </a>
      </div>

      <div data-work-copy className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] tracking-[0.2em] text-accent">
            {String(index + 1).padStart(2, '0')}
          </span>
          {project.award ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
              <Trophy className="h-3 w-3" aria-hidden="true" />
              {project.award}
            </span>
          ) : null}
          {project.client ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              <Lock className="h-3 w-3" aria-hidden="true" />
              {copy.clientProject}
            </span>
          ) : null}
        </div>

        <h3 className="mt-4 text-3xl font-semibold leading-[0.95] tracking-tightest sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {project.subtitle}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span>{project.role}</span>
          {project.period ? (
            <>
              <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
              <span>{project.period}</span>
            </>
          ) : null}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-5 space-y-2.5">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5 text-sm leading-relaxed">
              <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <span key={item} className="tag" dir="ltr">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-paper transition-colors hover:bg-accent hover:text-accent-ink"
          >
            {copy.visitLive}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </a>
          {project.codeUrl ? (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              {copy.viewCode}
            </a>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}

export default function Work() {
  const { t, isRtl } = useLanguage();
  const copy = t.work;
  const projects = t.projects.filter((project) => project.featured);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const section = sectionRef.current;
    if (!section) return undefined;

    const sign = isRtl ? -1 : 1;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-work-frame]').forEach((frame) => {
        const row = frame.closest('article');
        const image = frame.querySelector('[data-work-image]');
        const copyEl = row?.querySelector('[data-work-copy]');
        if (!row) return;

        const scrollTrigger = {
          trigger: row,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        };

        gsap.fromTo(
          frame,
          { x: -22 * sign },
          { x: 22 * sign, ease: 'none', scrollTrigger },
        );

        if (image) {
          gsap.fromTo(
            image,
            { xPercent: 3 * sign },
            { xPercent: -3 * sign, ease: 'none', scrollTrigger },
          );
        }

        if (copyEl) {
          gsap.fromTo(
            copyEl,
            { x: 20 * sign },
            { x: -20 * sign, ease: 'none', scrollTrigger },
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [isRtl]);

  return (
    <section id="work" ref={sectionRef} className="section overflow-x-clip border-t border-line">
      <div className="shell">
        <SectionHeading
          index={copy.index}
          label={copy.label}
          title={
            <>
              {copy.titleBefore}
              <span className="text-accent">{copy.titleAccent}</span>
              {copy.titleAfter}
            </>
          }
          description={copy.description}
          from="right"
        />

        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {projects.map((project, index) => (
            <FeaturedProject key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
