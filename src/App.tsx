import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import { About, Experience, Footer, Projects, Skills } from './components/Sections';
import type { NavSection } from './types';

const SECTIONS: NavSection[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
];

export default function App() {
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  const spotlight = useRef<HTMLDivElement>(null);

  // Soft glow that follows the mouse
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (spotlight.current) {
        spotlight.current.style.background = `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  // Highlight the nav item for the section currently in view
  useEffect(() => {
    const onScroll = () => {
      const marker = window.innerHeight * 0.35;
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= marker) current = s.id;
      }
      // At the very bottom, light up the last section
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = SECTIONS[SECTIONS.length - 1].id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="app">
      <div className="spotlight" ref={spotlight} />
      <a href="#content" className="skip">
        Skip to content
      </a>

      <div className="layout">
        <Header sections={SECTIONS} active={active} />
        <main id="content" className="content">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Footer />
        </main>
      </div>
    </div>
  );
}
