import { useLayoutEffect } from 'react';
import { navItems } from './data/content';
import useActiveSection from './hooks/useActiveSection';
import useReducedMotion from './hooks/useReducedMotion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import Cursor from './components/Cursor';

const sectionIds = navItems.map((n) => n.id);

export default function App() {
  const active = useActiveSection(sectionIds);
  const reduced = useReducedMotion();

  // Enable scroll-reveal styles only when motion is welcome and observers exist.
  useLayoutEffect(() => {
    const on = !reduced && typeof IntersectionObserver !== 'undefined';
    document.documentElement.classList.toggle('js-reveal', on);
    return () => document.documentElement.classList.remove('js-reveal');
  }, [reduced]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Cursor />
      <Nav active={active} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
