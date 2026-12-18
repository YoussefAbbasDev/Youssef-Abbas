import { useEffect, useRef } from 'react';
import { ArrowUpRight, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { profile } from '../../data/profile';
import { education } from '../../data/experience';
import { gsap, prefersReducedMotion } from '../../lib/gsap';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export default function About() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const section = sectionRef.current;
    const image = imageRef.current;
    if (!section || !image) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        image,
        { xPercent: -5, yPercent: -5 },
        {
          xPercent: 5,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: image,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { x: -16 },
          {
            x: 16,
            ease: 'none',
            scrollTrigger: {
              trigger: image,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section relative overflow-x-clip">
      <div className="shell">
        <SectionHeading
          index="01"
          label="About"
          title="Full-stack, from the interface down to the schema."
          description="I like the whole path: the interface people touch, the API behind it, and the database that has to stay honest."
          from="right"
        />

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5" x={-36} y={28}>
            <div className="relative">
              <div
                ref={frameRef}
                className="absolute -left-3 -top-3 hidden h-full w-full border border-accent/40 sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
                <img
                  ref={imageRef}
                  src="/MyPhoto.webp"
                  alt={`${profile.name}, ${profile.role}`}
                  width="600"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.14] object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/70">
                      Based in
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {profile.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] backdrop-blur">
                    Open to work
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal x={44}>
              <p className="text-xl font-medium leading-snug tracking-tight sm:text-2xl">
                {profile.about}
              </p>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">{profile.aboutSecondary}</p>
            </Reveal>

            <Reveal delay={0.08} x={34} className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <div className="border-t border-line pt-4">
                <p className="eyebrow">Focus</p>
                <p className="mt-1.5 text-sm">Full-stack web applications</p>
              </div>
              <div className="border-t border-line pt-4">
                <p className="eyebrow">Stack</p>
                <p className="mt-1.5 text-sm">React · Node.js · Express · MySQL</p>
              </div>
              <div className="border-t border-line pt-4">
                <p className="eyebrow">Availability</p>
                <p className="mt-1.5 text-sm">{profile.availability}</p>
              </div>
              <div className="border-t border-line pt-4">
                <p className="eyebrow">Currently</p>
                <p className="mt-1.5 flex items-start gap-1.5 text-sm">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {education[0].school}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14} x={26} className="mt-10">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent link-underline"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                See the full timeline
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
