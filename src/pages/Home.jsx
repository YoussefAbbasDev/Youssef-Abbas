import Hero from '../components/sections/Hero';
import Marquee from '../components/ui/Marquee';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Work from '../components/sections/Work';
import MoreWork from '../components/sections/MoreWork';
import Credentials from '../components/sections/Credentials';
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
      <Contact />
    </main>
  );
}
