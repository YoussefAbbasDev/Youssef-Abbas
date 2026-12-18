import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { navItems } from '../data/profile';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found — Youssef Abbas';
    window.scrollTo(0, 0);
    return () => {
      document.title = 'Youssef Abbas — Full-Stack Developer | React, Node.js & MySQL';
    };
  }, []);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative z-10 flex min-h-[100svh] items-center overflow-x-clip pb-20 pt-32 outline-none lg:pt-36"
    >
      <div className="shell">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">Error 404</p>
        <h1 className="mt-5 text-[clamp(3rem,10vw,7.5rem)] font-extrabold uppercase leading-[0.85] tracking-tightest">
          Page not <span className="text-outline">found</span>
        </h1>
        <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted">
          This link doesn&apos;t exist anymore — or never did. Head back home, or jump straight to a
          section.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent/90"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={`/${item.href}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {item.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
