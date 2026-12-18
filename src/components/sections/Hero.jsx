import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Mail,
  MapPin,
  MessageCircle,
  Trophy,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { gsap, prefersReducedMotion } from '../../lib/gsap';
import Magnetic from '../ui/Magnetic';

const Lanyard = lazy(() => import('../Lanyard/Lanyard'));

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const LanyardSkeleton = () => (
  <div className="relative h-full w-full" aria-hidden="true">
    <div className="absolute left-1/2 top-0 h-[25%] w-1.5 -translate-x-1/2 animate-pulse rounded-b bg-line/60 motion-reduce:animate-none" />
    <div className="absolute left-1/2 top-[21%] h-[7%] w-5 -translate-x-1/2 animate-pulse rounded-full bg-line/60 motion-reduce:animate-none" />
    <div className="absolute left-1/2 top-[51.9%] aspect-[5/7] w-[83%] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-2xl border border-line bg-surface/80 shadow-[0_28px_60px_rgba(0,0,0,0.22)] motion-reduce:animate-none" />
  </div>
);

export default function Hero() {
  const { t, isRtl } = useLanguage();
  const { profile, hero } = t;
  const [enable3D, setEnable3D] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const heroRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setShowBadge(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    // In production the hero markup is already in the HTML, so running the
    // intro again would hide then replay it (hurts LCP and looks like a flash).
    if (typeof window !== 'undefined' && window.__PRERENDERED__) return undefined;

    const scope = heroRef.current;
    if (!scope) return undefined;

    const lines = animate(scope.querySelectorAll('[data-hero-line]'), {
      translateY: ['110%', '0%'],
      duration: 1100,
      delay: (_, index) => 120 + index * 120,
      ease: 'outExpo',
    });

    const fades = animate(scope.querySelectorAll('[data-hero-fade]'), {
      translateY: [18, 0],
      opacity: [0, 1],
      duration: 900,
      delay: (_, index) => 420 + index * 90,
      ease: 'outCubic',
    });

    return () => {
      lines.revert?.();
      fades.revert?.();
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const scope = heroRef.current;
    const copy = scope?.querySelector('[data-hero-copy]');
    if (!scope || !copy) return undefined;

    const drift = isRtl ? 1 : -1;
    const ctx = gsap.context(() => {
      gsap.to(copy, {
        x: drift * 34,
        y: -44,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, scope);

    return () => ctx.revert();
  }, [isRtl]);

  const activate3D = () => {
    if (prefersReducedMotion()) return;
    setEnable3D(true);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label={hero.aria}
      className="relative flex min-h-[100svh] items-center overflow-x-clip pb-14 pt-32 sm:pt-36 lg:pb-20 lg:pt-32"
    >
      {showBadge ? (
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="shell relative flex h-full justify-end">
            <div className="relative h-full w-[420px] xl:w-[470px] 2xl:w-[500px]">
              <div
                className="absolute left-1/2 top-[53%] h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20"
                aria-hidden="true"
              />
              <div
                className="absolute left-1/2 top-[53%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/60"
                aria-hidden="true"
              />

              {enable3D ? (
                <div className="pointer-events-auto h-full w-full" aria-hidden="true">
                  <Suspense fallback={<LanyardSkeleton />}>
                    <Lanyard
                      position={[0, -0.38, 16.15]}
                      gravity={[0, -40, 0]}
                      fov={18}
                      transparent
                    />
                  </Suspense>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={activate3D}
                  onPointerEnter={activate3D}
                  onFocus={activate3D}
                  aria-label={hero.interactiveAria}
                  className="group pointer-events-auto relative flex h-full w-full cursor-pointer flex-col items-center outline-none"
                >
                  <img
                    src="/lanyard-hero.webp"
                    srcSet="/lanyard-hero-420.webp 420w, /lanyard-hero.webp 760w"
                    sizes="(min-width: 1024px) 420px, 760px"
                    alt=""
                    width="760"
                    height="1514"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    className="h-[80vh] w-auto max-w-full object-contain object-top drop-shadow-[0_28px_60px_rgba(0,0,0,0.35)] transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
                  />
                  <span className="pointer-events-none absolute bottom-[10vh] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-accent/30 bg-paper/80 px-4 py-2 text-[11px] font-semibold text-accent opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {hero.interactiveHint}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : null}

      <div className="shell pointer-events-none relative z-10 grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-6">
        <div data-hero-copy className="pointer-events-auto lg:col-span-7">
          <div data-hero-fade className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </span>
          </div>

          <h1 className="mt-7 text-[clamp(3.6rem,11.5vw,8.5rem)] font-extrabold uppercase leading-[0.82] tracking-tightest">
            <span className="sr-only">{hero.nameSr(profile.name, profile.role)}</span>
            <span className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
              <span data-hero-line className="hero-line">
                {profile.firstName}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
              <span data-hero-line className="hero-line text-outline">
                {profile.lastName}
              </span>
            </span>
          </h1>

          <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent sm:text-xs">
              {profile.role}
            </p>
            <span className="h-px w-8 bg-line" aria-hidden="true" />
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted sm:text-xs">
              {hero.stackLine}
            </p>
          </div>

          <p
            data-hero-fade
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base"
          >
            {profile.summary}
          </p>

          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.18}>
              <a
                href="#work"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink shadow-[0_14px_40px_-16px_rgb(var(--accent)/0.8)] transition-colors hover:bg-accent/90"
              >
                {hero.viewWork}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>

            <a
              href="/Youssef_Abbas_FullStack_Developer_CV.pdf"
              download
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-line px-6 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {hero.downloadCv}
            </a>
          </div>

          <div
            data-hero-fade
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
          >
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span dir="ltr">{profile.email}</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer me"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {profile.location}
            </span>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-accent sm:flex"
        aria-label={hero.scrollAria}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">{hero.scroll}</span>
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
