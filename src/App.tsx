import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Intro } from './components/Intro';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { PlateCutScene } from './components/PlateCutScene';
import { Writing } from './components/Writing';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Cursor } from './components/Cursor';
import { prefersReducedMotionNow, useReducedMotion } from './hooks/useReducedMotion';
import { goToHash } from './utils/scroll';

function shouldPlayIntroInitially(): boolean {
  if (typeof window === 'undefined') return false;
  // Play on every homepage visit and reload; respect reduced-motion only.
  return !prefersReducedMotionNow();
}

export default function App() {
  const [introPlaying, setIntroPlaying] = useState<boolean>(shouldPlayIntroInitially);
  const [heroActive, setHeroActive] = useState<boolean>(() => !introPlaying);
  const [heroInstant, setHeroInstant] = useState<boolean>(() => !introPlaying);
  const flightStartedRef = useRef(false);
  const [introRunId, setIntroRunId] = useState(1);
  const reduced = useReducedMotion();

  const handleFlightStart = useCallback(() => {
    flightStartedRef.current = true;
    setHeroInstant(false);
    setHeroActive(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    if (!flightStartedRef.current) {
      setHeroInstant(true);
    }
    setIntroPlaying(false);
    setHeroActive(true);
  }, []);

  const replayIntro = useCallback(() => {
    if (reduced) {
      goToHash('#top', true);
      return;
    }
    flightStartedRef.current = false;
    setHeroInstant(false);
    goToHash('#top', true);
    setHeroActive(false);
    setIntroRunId((n) => n + 1);
    setIntroPlaying(true);
  }, [reduced]);

  // Respect reduced-motion preference toggled on live
  useEffect(() => {
    if (reduced && introPlaying) {
      setIntroPlaying(false);
      setHeroActive(true);
    }
  }, [reduced, introPlaying]);

  // Deep links (e.g. "Back to projects"): scroll to the section once the intro is over
  const deepLinkRef = useRef(typeof window === 'undefined' ? '' : window.location.hash);
  useEffect(() => {
    const hash = deepLinkRef.current;
    if (introPlaying || hash.length < 2) return;
    const t = window.setTimeout(() => {
      deepLinkRef.current = '';
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 120);
    return () => window.clearTimeout(t);
  }, [introPlaying]);

  const pageInert = introPlaying;

  return (
    <>
      <div inert={pageInert} className="site-shell">
        <a
          href="#main-content"
          className="skip-link fixed left-4 top-3 z-[400] rounded-full bg-paper px-4 py-2 font-sans text-xs font-semibold text-ink"
        >
          Skip to main content
        </a>

        <Navbar brandHidden={introPlaying} chromeRevealed={!introPlaying || heroActive} />

        <main id="main-content">
          <Hero active={heroActive} instant={heroInstant} />
          <About />
          <Projects />
          <PlateCutScene />
          <Writing />
          <Skills />
          <Contact onReplayIntro={replayIntro} />
        </main>
      </div>

      {introPlaying && (
        <Intro
          runId={introRunId}
          onFlightStart={handleFlightStart}
          onComplete={handleIntroComplete}
        />
      )}


      <Cursor />
    </>
  );
}
