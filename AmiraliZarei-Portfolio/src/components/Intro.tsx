import { useCallback, useEffect, useRef, useState } from 'react';
import { AZ_VIEW_BOX, AZ_PATH, AZ_DRAW_PATHS, AZ_DRAW_WIDTH, AZ_CLIP_RECT } from '../data/brandGeometry';
import { lockBody } from '../utils/bodyLock';

interface IntroProps {
  runId: number;
  onFlightStart: () => void;
  onComplete: () => void;
}

function computeInitialMonoBox() {
  const vw = window.innerWidth || 1200;
  const vh = window.innerHeight || 800;
  const w = Math.max(104, Math.min(176, vw * 0.3, vh * 0.25));
  const h = (w * 116) / 146;
  return {
    x: vw / 2 - w / 2,
    y: vh / 2 - h / 2 - 18,
    w,
    h,
  };
}

export function Intro({ runId, onFlightStart, onComplete }: IntroProps) {
  const [monoBox] = useState(computeInitialMonoBox);
  const [wordPhase, setWordPhase] = useState<'hidden' | 'in'>('hidden');
  const [flying, setFlying] = useState(false);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const monoFlightRef = useRef<HTMLDivElement | null>(null);
  const wordFlightRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const finishedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearTimers();
    try {
      sessionStorage.setItem('az-intro-seen', '1');
    } catch {
      // ignore private storage restrictions
    }
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const unlock = lockBody();
    // Make sure we start at top so header handoff happens on the hero chapter
    if (window.scrollY !== 0) window.scrollTo({ top: 0, behavior: 'auto' });

    timersRef.current.push(
      window.setTimeout(() => setWordPhase('in'), 920)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        if (finishedRef.current) return;
        setFlying(true);
        onFlightStart();

        const monoTarget = document.getElementById('nav-monogram-target');
        const wordTarget = document.getElementById('nav-wordmark-target');
        const ease = 'cubic-bezier(0.76, 0, 0.16, 1)';
        const duration = 1000;

        if (curtainRef.current) {
          curtainRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 980,
            delay: 60,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            fill: 'forwards',
          });
        }
        if (gridRef.current) {
          gridRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 420,
            easing: 'ease-out',
            fill: 'forwards',
          });
        }

        if (monoTarget && monoFlightRef.current) {
          const m = monoTarget.getBoundingClientRect();
          const dx = m.left - monoBox.x;
          const dy = m.top - monoBox.y;
          const s = m.width / monoBox.w;
          monoFlightRef.current.animate(
            [
              { transform: 'translate3d(0px, 0px, 0) scale(1)' },
              { transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${s.toFixed(5)})` },
            ],
            { duration, easing: ease, fill: 'forwards' }
          );
        }

        if (wordTarget && wordFlightRef.current) {
          const wTarget = wordTarget.getBoundingClientRect();
          const wSelf = wordFlightRef.current.getBoundingClientRect();
          const dx = wTarget.left - wSelf.left;
          const dy = wTarget.top - wSelf.top;
          wordFlightRef.current.animate(
            [
              { transform: 'translate3d(0px, 0px, 0)' },
              { transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)` },
            ],
            { duration, easing: ease, fill: 'forwards' }
          );
        }

        timersRef.current.push(window.setTimeout(finish, duration + 20));
      }, 1620)
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finish();
      }
    };
    const onResize = () => finish();
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', onResize);

    return () => {
      clearTimers();
      unlock();
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('resize', onResize);
    };
  }, [monoBox, onFlightStart, finish]);

  // When wordPhase switches to 'in', transition letterSpacing to 0.22em (matching header).
  // wordFlightRef is fixed positioned at its initial spot; once letter-spacing transition completes (~1.6s) it matches header dimensions.

  return (
    <div
      key={runId}
      className="fixed inset-0 z-[200]"
      aria-label="Introduction"
      data-intro-state={flying ? 'flying' : 'drawing'}
    >
      {/* Curtain background + atmospheric drafting grid (fades during travel) */}
      <div ref={curtainRef} className="absolute inset-0 bg-ink">
        <div ref={gridRef} className="absolute inset-0 overflow-hidden">
          <svg className="h-full w-full" aria-hidden="true">
            <defs>
              <pattern id="intro-grid" width="72" height="72" patternUnits="userSpaceOnUse">
                <path d="M 72 0 L 0 0 0 72" fill="none" stroke="#F3F3F0" strokeOpacity="0.045" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#intro-grid)" />
          </svg>
          <div className="intro-crosshair intro-crosshair-tl" aria-hidden="true" />
          <div className="intro-crosshair intro-crosshair-br" aria-hidden="true" />
        </div>

        <div className="intro-meta absolute bottom-7 left-6 hidden font-mono text-[10px] tracking-[0.22em] text-muted sm:block sm:left-10">
          PORTFOLIO — PYTHON / SYSTEMS THINKING
        </div>
      </div>

      {/* Monogram flight layer — above curtain so it stays solid during the wipe */}
      <div
        ref={monoFlightRef}
        className="pointer-events-none fixed left-0 top-0 will-change-transform"
        style={{
          left: `${monoBox.x}px`,
          top: `${monoBox.y}px`,
          width: `${monoBox.w}px`,
          height: `${monoBox.h}px`,
          transformOrigin: '0 0',
        }}
      >
        <svg viewBox={AZ_VIEW_BOX} className="block h-full w-full" aria-hidden="true">
          <defs>
            <clipPath id={`intro-clip-${runId}`}>
              <rect
                x={AZ_CLIP_RECT.x - 20}
                y={AZ_CLIP_RECT.y}
                width={AZ_CLIP_RECT.width + 40}
                height={AZ_CLIP_RECT.height}
              />
            </clipPath>
          </defs>

          {/* Drafting centerlines (drawn first, then solidified) */}
          <g
            clipPath={`url(#intro-clip-${runId})`}
            className="intro-stroke-group"
            fill="none"
            stroke="#F3F3F0"
            strokeWidth={AZ_DRAW_WIDTH}
            strokeLinecap="butt"
            strokeLinejoin="miter"
          >
            {AZ_DRAW_PATHS.map((d, i) => (
              <path
                key={i}
                d={d}
                pathLength={1}
                className={`intro-draw-path intro-draw-${i}`}
                style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
              />
            ))}
          </g>

          {/* Exact final geometry */}
          <path d={AZ_PATH} fill="#F3F3F0" className="intro-solid-path" />

          {/* Blueprint guide hairlines around symbol */}
          <g className="intro-guides" stroke="#4D7CFE" strokeWidth="0.7" fill="none">
            <line x1="6" y1="8" x2="140" y2="8" strokeOpacity="0.55" />
            <line x1="6" y1="108" x2="140" y2="108" strokeOpacity="0.55" />
            <line x1="1" y1="6" x2="1" y2="110" strokeOpacity="0.3" />
            <rect x="6.96" y="8" width="132.08" height="100" strokeOpacity="0.25" strokeDasharray="2 3" />
          </g>
        </svg>
      </div>

      {/* Wordmark flight layer — centered in fixed box, untransformed inline-block for exact FLIP */}
      <div
        className="pointer-events-none fixed left-0 right-0 text-center"
        style={{ top: `${monoBox.y + monoBox.h + 36}px` }}
      >
        <span
          ref={wordFlightRef}
          className={`brand-wordmark intro-word inline-block will-change-transform ${
            wordPhase === 'in' ? 'intro-word-in' : ''
          }`}
        >
          AMIRALI ZAREI
        </span>
      </div>

      {/* Skip control always visible and keyboard-focusable */}
      <button
        type="button"
        onClick={finish}
        className="fixed bottom-5 right-5 z-[220] inline-flex min-h-[42px] items-center gap-3 rounded-full border border-[#34343E] bg-ink/80 px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#D6D6DB] backdrop-blur transition-colors hover:border-accent hover:text-paper focus-visible:outline-2 focus-visible:outline-accent sm:bottom-8 sm:right-10"
      >
        Skip intro
        <span aria-hidden="true" className="text-accent">→</span>
      </button>
    </div>
  );
}
