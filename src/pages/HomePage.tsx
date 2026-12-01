import Hero from '../components/Hero/Hero.tsx';
import RehabInfo from '../components/RehabInfo/RehabInfo.tsx';
import WhoIHelp from '../components/WhoIHelp/WhoIHelp.tsx';
import About from '../components/About/About.tsx';

/**
 * HOME PAGE — the main one-page site, top to bottom.
 * Reorder or remove sections here. (The header and footer are added around
 * every page in src/App.tsx.)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <RehabInfo />
      <WhoIHelp />
      <About />
    </>
  );
}
