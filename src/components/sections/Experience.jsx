import { useEffect, useRef } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { gsap, prefersReducedMotion } from '../../lib/gsap';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export default function Experience() {
  const { t } = useLanguage();
  const { experience: copy } = t;
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const section = sectionRef.current;
    if (!section) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-timeline-line]').forEach((line) => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: line.parentElement,
              start: 'top 80%',
              end: 'bottom 70%',
              scrub: 0.5,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section overflow-x-clip border-t border-line"
    >
      <div className="shell">
        <SectionHeading
          index={copy.index}
          label={copy.label}
          title={copy.title}
          description={copy.description}
          from="left"
        />

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal x={-40}>
              <h3 className="eyebrow">{copy.experienceLabel}</h3>
            </Reveal>

            <div className="relative mt-7 ps-6">
              <span
                className="absolute start-0 top-0 h-full w-px bg-line"
                aria-hidden="true"
              />
              <span
                data-timeline-line
                className="absolute start-0 top-0 h-full w-px origin-top bg-accent"
                aria-hidden="true"
              />

              <ol className="space-y-10">
                {copy.items.map((item, index) => (
                  <Reveal
                    as="li"
                    key={item.role}
                    delay={index * 0.06}
                    x={-40}
                    y={20}
                    className="relative"
                  >
                    <span
                      className="absolute -start-[27px] top-1.5 h-2 w-2 rounded-full bg-accent ring-4 ring-paper"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      {item.period}
                    </p>
                    <h4 className="mt-2 text-xl font-semibold tracking-tight">{item.role}</h4>
                    <p className="mt-1 text-sm text-muted">
                      {item.org} · {item.location}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-2.5">
                          <span
                            className="mt-2 h-px w-3 shrink-0 bg-accent/70"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          <div>
            <Reveal x={40}>
              <h3 className="eyebrow">{copy.educationLabel}</h3>
            </Reveal>

            <div className="relative mt-7 ps-6">
              <span
                className="absolute start-0 top-0 h-full w-px bg-line"
                aria-hidden="true"
              />
              <span
                data-timeline-line
                className="absolute start-0 top-0 h-full w-px origin-top bg-accent"
                aria-hidden="true"
              />

              <ol className="space-y-10">
                {copy.education.map((item, index) => (
                  <Reveal
                    as="li"
                    key={item.school}
                    delay={index * 0.06}
                    x={40}
                    y={20}
                    className="relative"
                  >
                    <span
                      className="absolute -start-[27px] top-1.5 h-2 w-2 rounded-full bg-line ring-4 ring-paper"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {item.period}
                    </p>
                    <h4 className="mt-2 text-xl font-semibold tracking-tight">{item.school}</h4>
                    <p className="mt-1 text-sm text-muted">{item.degree}</p>
                    <p className="mt-1 text-sm text-muted">{item.note}</p>

                    {item.credential ? (
                      <a
                        href={item.credential.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-start gap-1.5 text-xs font-medium text-accent transition-colors hover:text-ink"
                      >
                        <span>{item.credential.label}</span>
                        <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                    ) : null}
                  </Reveal>
                ))}
              </ol>
            </div>

            <Reveal delay={0.1} x={32} className="mt-10 border-t border-line pt-6">
              <a
                href="/Youssef_Abbas_FullStack_Developer_CV.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {copy.downloadCv}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
