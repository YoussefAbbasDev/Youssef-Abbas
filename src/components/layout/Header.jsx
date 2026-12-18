import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { navItems, profile } from '../../data/profile';
import { useTheme } from '../../contexts/ThemeContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const resolveHref = (href) => (onHome ? href : `/${href}`);
  const closeRef = useRef(null);
  const menuButtonRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);

      const threshold = window.scrollY + 160;
      let current = '';
      let closest = -Infinity;

      for (const item of navItems) {
        const section = document.getElementById(item.href.slice(1));
        if (!section) continue;

        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= threshold && top > closest) {
          closest = top;
          current = item.href;
        }
      }

      setActive(current);
    };

    const requestMeasure = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', requestMeasure, { passive: true });
    window.addEventListener('resize', requestMeasure);

    return () => {
      window.removeEventListener('scroll', requestMeasure);
      window.removeEventListener('resize', requestMeasure);
      cancelAnimationFrame(frame);
    };
  }, []);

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
            aria-label={`${profile.name} — home`}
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

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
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
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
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
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-accent hover:text-accent lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={dialogRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="safe-bottom fixed inset-0 z-[70] flex flex-col bg-paper lg:hidden"
          >
            <div className="shell flex h-[72px] shrink-0 items-center justify-between">
              <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
              <button
                ref={closeRef}
                type="button"
                onClick={closeMenu}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="shell flex flex-1 flex-col justify-center">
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
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
