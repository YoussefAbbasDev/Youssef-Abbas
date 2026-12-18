import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Header({ onHome = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLang } = useLanguage();
  const resolveHref = (href) => (onHome ? href : `/${href}`);
  const closeRef = useRef(null);
  const menuButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const navItems = t.nav;
  const profile = t.profile;

  useEffect(() => {
    let frame = 0;
    let tops = [];

    // Measure section positions only on mount/resize; scrolling just compares
    // against the cached offsets so no layout is read on every scroll frame.
    const measure = () => {
      tops = navItems
        .map((item) => {
          const section = document.getElementById(item.href.slice(1));
          if (!section) return null;
          return {
            href: item.href,
            top: section.getBoundingClientRect().top + window.scrollY,
          };
        })
        .filter(Boolean);
    };

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);

      const threshold = y + 160;
      let current = '';
      let closest = -Infinity;
      for (const item of tops) {
        if (item.top <= threshold && item.top > closest) {
          closest = item.top;
          current = item.href;
        }
      }
      setActive(current);
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      requestUpdate();
    };

    const init = requestAnimationFrame(() => {
      measure();
      update();
    });

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('load', onResize);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(init);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
    };
  }, [navItems]);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll('a[href], button:not([disabled])'),
      ).filter((node) => node.offsetParent !== null);

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  return (
    <>
      <header
        className={`safe-top fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'border-b border-line bg-paper/95 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-4">
          <a
            href={resolveHref('#home')}
            className="group flex items-center gap-2.5 rounded-lg"
            aria-label={t.ui.homeAria(profile.name)}
          >
            <img
              src="/logo-64.png"
              alt=""
              width="34"
              height="34"
              className="h-[34px] w-[34px] rounded-full transition-transform duration-500 group-hover:rotate-[8deg]"
            />
            <span className="hidden text-[15px] font-semibold tracking-tight sm:inline">
              {profile.name}
            </span>
          </a>

          <nav
            aria-label={t.ui.primaryNav}
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                aria-current={active === item.href ? 'true' : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active === item.href ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                {active === item.href ? (
                  <span className="absolute inset-x-4 -bottom-0.5 h-px bg-accent" aria-hidden="true" />
                ) : null}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              lang={lang === 'en' ? 'ar' : 'en'}
              className="flex h-10 items-center justify-center rounded-full border border-line px-3.5 font-mono text-[11px] font-semibold text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
              aria-label={t.ui.switchLangAria}
              title={t.ui.switchLangAria}
            >
              {t.ui.langSwitch}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
              aria-label={theme === 'dark' ? t.ui.switchToLight : t.ui.switchToDark}
              title={theme === 'dark' ? t.ui.switchToLight : t.ui.switchToDark}
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <a
              href={resolveHref('#contact')}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-accent hover:text-accent-ink sm:inline-flex"
            >
              {t.ui.letsTalk}
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-accent hover:text-accent lg:hidden"
              aria-label={t.ui.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          ref={dialogRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.ui.mobileNav}
          className="mobile-menu safe-bottom fixed inset-0 z-[70] flex flex-col bg-paper lg:hidden"
        >
            <div className="shell flex h-[72px] shrink-0 items-center justify-between">
              <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
              <button
                ref={closeRef}
                type="button"
                onClick={closeMenu}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent"
                aria-label={t.ui.closeMenu}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label={t.ui.mobileNav} className="shell flex flex-1 flex-col justify-center">
              <ul className="flex flex-col">
                {navItems.map((item, index) => (
                  <li key={item.href} className="border-b border-line last:border-0">
                    <a
                      href={resolveHref(item.href)}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between gap-4 py-5 text-4xl font-semibold tracking-tightest transition-colors hover:text-accent sm:text-5xl"
                    >
                      {item.label}
                      <span className="font-mono text-[11px] font-normal tracking-[0.2em] text-muted">
                        0{index + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-6 text-sm">
                <button
                  type="button"
                  onClick={toggleLang}
                  lang={lang === 'en' ? 'ar' : 'en'}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-line px-4 font-mono text-[11px] font-semibold text-accent transition-colors hover:border-accent"
                >
                  {t.ui.langSwitch}
                </button>
                <a href={`mailto:${profile.email}`} className="text-muted hover:text-accent">
                  {profile.email}
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="text-muted hover:text-accent"
                >
                  GitHub
                </a>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-accent"
                >
                  WhatsApp
                </a>
              </div>
            </nav>
          </div>
        ) : null}
    </>
  );
}
