import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Background from './components/layout/Background';
import ScrollProgress from './components/layout/ScrollProgress';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { useLanguage } from './contexts/LanguageContext';

function DocumentMeta() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    document.title = isHome ? t.meta.title : t.meta.notFoundTitle;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t.meta.description);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', t.meta.ogLocale);
  }, [t, isHome]);

  return null;
}

function App() {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <DocumentMeta />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        {t.ui.skip}
      </a>

      <Background />
      <ScrollProgress />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
