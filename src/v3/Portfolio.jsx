import { useCallback, useEffect, useState } from 'react';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import './styles.css';
import resume from '../assets/resume.pdf';
import portrait from '../assets/profile.png';
import headshot from '../assets/AboutImg.png';
import { Preloader, Cursor, Nav } from './Chrome';
import { Hero, About, Experience } from './Sections1';
import { Marquee, Projects, Skills, Services, Contact, Footer } from './Sections2';
import { useSmoothScroll, usePrefersReducedMotion } from './hooks';
import { useSiteProtection } from './protection';

export default function Portfolio({ onReturn }) {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);
  useSmoothScroll(!reduced);
  useSiteProtection();

  // The classic site loads Bootstrap globally; switch it off while this edition is open so the
  // two stylesheets never mix (going back reloads the classic site cleanly).
  useEffect(() => {
    const bootstrap = document.getElementById('bootstrap-css');
    if (bootstrap) bootstrap.disabled = true;
    document.documentElement.classList.add('v3');
    window.scrollTo(0, 0);
    return () => { if (bootstrap) bootstrap.disabled = false; document.documentElement.classList.remove('v3'); };
  }, []);

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Preloader onDone={done} />
      <Cursor />
      <div className="noise" aria-hidden="true" />
      <Nav resume={resume} onReturn={onReturn} />
      <main>
        <Hero ready={ready} resume={resume} />
        <Marquee />
        <About portrait={portrait} headshot={headshot} />
        <Experience />
        <Projects />
        <Skills />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
