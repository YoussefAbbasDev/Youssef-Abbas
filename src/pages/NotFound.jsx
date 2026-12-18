import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();
  const copy = t.notFound;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative z-10 flex min-h-[100svh] items-center overflow-x-clip pb-20 pt-32 outline-none lg:pt-36"
    >
      <div className="shell">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">{copy.code}</p>
        <h1 className="mt-5 text-[clamp(3rem,10vw,7.5rem)] font-extrabold leading-[0.85] tracking-tightest">
          {copy.titleBefore}
          <span className="text-outline">{copy.titleAccent}</span>
        </h1>
        <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted">{copy.text}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent/90"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            {copy.backHome}
          </Link>
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={`/${item.href}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {item.label}
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
