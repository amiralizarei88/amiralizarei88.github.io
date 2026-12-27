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
import { ProjectReader } from './components/ProjectReader';
import { EssayReader } from './components/EssayReader';
import { Cursor } from './components/Cursor';
import { essays, type EssayItem } from './data/portfolio';
import { prefersReducedMotionNow, useReducedMotion } from './hooks/useReducedMotion';
import { goToHash } from './utils/scroll';

function shouldPlayIntroInitially(): boolean {
  if (typeof window === 'undefined') return false;
  if (prefersReducedMotionNow()) return false;
  if (window.location.hash && window.location.hash.length > 1) return false;
  try {
    if (sessionStorage.getItem('az-intro-seen') === '1') return false;
  } catch {
    // storage unavailable — allow intro
  }
  return true;
}

export default function App() {
  const [introPlaying, setIntroPlaying] = useState<boolean>(shouldPlayIntroInitially);
  const [heroActive, setHeroActive] = useState<boolean>(() => !introPlaying);
  const [heroInstant, setHeroInstant] = useState<boolean>(() => !introPlaying);
  const flightStartedRef = useRef(false);
  const [introRunId, setIntroRunId] = useState(1);
  const [readerKey, setReaderKey] = useState<'cs50' | 'elements' | null>(null);
  const [activeEssay, setActiveEssay] = useState<EssayItem | null>(null);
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
    setReaderKey(null);
    setActiveEssay(null);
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

  // Deep-link hash landing (skipped intro)
  useEffect(() => {
    const hash = window.location.hash;
    if (!introPlaying && hash.length > 1) {
      const t = window.setTimeout(() => {
        const id = hash.slice(1);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 120);
      return () => window.clearTimeout(t);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const pageInert = introPlaying || readerKey !== null || activeEssay !== null;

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
          <Projects onOpenReader={(key) => setReaderKey(key)} />
          <PlateCutScene />
          <Writing onReadEssay={(essay) => setActiveEssay(essay)} />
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

      {readerKey && (
        <ProjectReader
          readerKey={readerKey}
          onClose={() => setReaderKey(null)}
        />
      )}

      {activeEssay && (
        <EssayReader
          key={activeEssay.id}
          essay={activeEssay}
          otherEssay={essays.find((e) => e.id !== activeEssay.id) || activeEssay}
          onSelectOther={(essay) => setActiveEssay(essay)}
          onClose={() => setActiveEssay(null)}
        />
      )}

      <Cursor />
    </>
  );
}
