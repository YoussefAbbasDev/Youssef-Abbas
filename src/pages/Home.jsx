import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/sections/Hero';
import Marquee from '../components/ui/Marquee';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Work from '../components/sections/Work';
import MoreWork from '../components/sections/MoreWork';
import Credentials from '../components/sections/Credentials';
import Faq from '../components/sections/Faq';
import Contact from '../components/sections/Contact';

const STACK = [
  'React',
  'Node.js',
  'Express',
  'MySQL',
  'Tailwind CSS',
  'Three.js',
  'JavaScript',
  'PHP',
  'Python',
  'Git',
];

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
      <Hero />

      <div className="relative z-10">
        <Marquee items={STACK} />
      </div>

      <About />
      <Experience />
      <Work />
      <MoreWork />
      <Credentials />
      <Faq />
      <Contact />
    </main>
  );
}
