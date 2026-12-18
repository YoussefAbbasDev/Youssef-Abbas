import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Background from './components/layout/Background';
import ScrollProgress from './components/layout/ScrollProgress';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { useLanguage } from './contexts/LanguageContext';

function DocumentMeta({ isHome }) {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = isHome ? t.meta.title : t.meta.notFoundTitle;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t.meta.description);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', t.meta.ogLocale);

    const ogLocaleAlternate = document.querySelector('meta[property="og:locale:alternate"]');
    if (ogLocaleAlternate) {
      ogLocaleAlternate.setAttribute('content', t.meta.ogLocale === 'ar_EG' ? 'en_US' : 'ar_EG');
    }
  }, [t, isHome]);

  return null;
}

function App() {
  const { t } = useLanguage();
  const [pathname, setPathname] = useState(() =>
    typeof window === 'undefined' ? '/' : window.location.pathname,
  );
  const isHome = pathname === '/';

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <DocumentMeta isHome={isHome} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        {t.ui.skip}
      </a>

      <Background />
      <ScrollProgress />
      <Header onHome={isHome} />

      {isHome ? <Home /> : <NotFound />}

      <Footer onHome={isHome} />
      <Analytics />
    </div>
  );
}

export default App;
