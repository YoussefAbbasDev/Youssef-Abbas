import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Footer() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const { profile, footer, nav } = t;
  const onHome = pathname === '/';
  const resolveHref = (href) => (onHome ? href : `/${href}`);

  return (
    <footer className="relative z-10 border-t border-line">
      <div className="shell py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <a href={resolveHref('#home')} className="inline-flex items-center gap-3">
              <img
                src="/logo-64.png"
                alt=""
                width="38"
                height="38"
                className="h-[38px] w-[38px] rounded-full"
              />
              <span className="text-lg font-semibold tracking-tight">{profile.name}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {footer.blurb(profile.role, profile.location)}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent link-underline"
            >
              <span dir="ltr">{profile.email}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow">{footer.navigate}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={resolveHref(item.href)} className="text-muted transition-colors hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow">{footer.elsewhere}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="text-muted transition-colors hover:text-accent"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors hover:text-accent"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="text-muted transition-colors hover:text-accent"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="/Youssef_Abbas_FullStack_Developer_CV.pdf"
                  download
                  className="text-muted transition-colors hover:text-accent"
                >
                  {footer.downloadCv}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.rights(new Date().getFullYear(), profile.name)}</p>
          <div className="flex items-center gap-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
              React · Tailwind · GSAP
            </p>
            <a
              href={resolveHref('#home')}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              {footer.backToTop}
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
