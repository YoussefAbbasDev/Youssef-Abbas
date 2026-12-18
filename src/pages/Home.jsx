import { useEffect } from 'react';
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
  useEffect(() => {
    const scrollToHash = () => {
      const { hash } = window.location;
      if (!hash) return undefined;
      return window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
      }, 80);
    };

    let timer = scrollToHash();
    const onHashChange = () => {
      window.clearTimeout(timer);
      timer = scrollToHash();
    };
    window.addEventListener('hashchange', onHashChange);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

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
