import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useInView } from '../hooks/useInView';
import { anchorClick } from '../utils/scroll';
import { promptPhrase } from '../data/portfolio';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);

const PLATES = [
  { label: 'Python & Logic', href: '#project-python', num: '01', art: 'python' },
  { label: 'Jarvis', href: '#project-jarvis', num: '02', art: 'jarvis' },
  { label: 'Elements of AI', href: '#project-elements', num: '03', art: 'elements' },
  { label: 'Ganjifeh', href: '#project-ganjifeh', num: '04', art: 'ganjifeh' },
];

function MiniPlateArt({ kind }: { kind: string }) {
  if (kind === 'python') {
    return (
      <svg viewBox="0 0 220 190" className="h-full w-full" aria-hidden="true">
        <rect width="220" height="190" fill="#F3F3F0" />
        <rect x="18" y="62" width="42" height="30" fill="#0B0B0D" />
        <path d="M60 77 H88 M120 77 H148" stroke="#0B0B0D" strokeWidth="4" />
        <polygon points="104,52 128,77 104,102 80,77" fill="#F3F3F0" stroke="#0B0B0D" strokeWidth="4" />
        <path d="M120 77 L148 50 H178 M120 77 L178 77 M120 77 L148 104 H178" fill="none" stroke="#4D7CFE" strokeWidth="3" />
        <rect x="178" y="40" width="26" height="20" fill="#0B0B0D" />
        <rect x="178" y="67" width="26" height="20" fill="#0B0B0D" />
        <rect x="178" y="94" width="26" height="20" fill="#0B0B0D" />
        <text x="18" y="158" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.5" fill="#0B0B0D">
          LOGIC / PY
        </text>
      </svg>
    );
  }
  if (kind === 'jarvis') {
    return (
      <svg viewBox="0 0 220 190" className="h-full w-full" aria-hidden="true">
        <rect width="220" height="190" fill="#141418" />
        <circle cx="110" cy="95" r="66" fill="none" stroke="#F3F3F0" strokeOpacity="0.18" />
        <circle cx="110" cy="95" r="46" fill="none" stroke="#4D7CFE" strokeOpacity="0.7" strokeDasharray="4 4" />
        <polygon points="110,58 146,120 74,120" fill="none" stroke="#F3F3F0" strokeWidth="2.5" />
        <circle cx="58" cy="62" r="5" fill="#4D7CFE" />
        <circle cx="168" cy="64" r="5" fill="#F3F3F0" />
        <circle cx="164" cy="134" r="5" fill="#4D7CFE" />
        <line x1="58" y1="62" x2="110" y2="95" stroke="#F3F3F0" strokeOpacity="0.25" />
        <line x1="168" y1="64" x2="110" y2="95" stroke="#F3F3F0" strokeOpacity="0.25" />
      </svg>
    );
  }
  if (kind === 'elements') {
    return (
      <svg viewBox="0 0 220 190" className="h-full w-full" aria-hidden="true">
        <rect width="220" height="190" fill="#111116" />
        {[44, 66, 58, 92, 112, 134].map((h, i) => (
          <rect
            key={i}
            x={20 + i * 31}
            y={158 - h}
            width="20"
            height={h}
            fill="none"
            stroke={i === 5 ? '#4D7CFE' : '#F3F3F0'}
            strokeOpacity={i === 5 ? 1 : 0.5}
            strokeWidth="1.5"
          />
        ))}
        <line x1="16" y1="158" x2="206" y2="158" stroke="#F3F3F0" strokeOpacity="0.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 190" className="h-full w-full" aria-hidden="true">
      <rect width="220" height="190" fill="#EAE3D4" />
      <g transform="translate(110 92)">
        <rect x="-50" y="-64" width="100" height="128" fill="#F5F1E8" stroke="#0B0B0D" strokeWidth="2" />
        <rect x="-26" y="-26" width="52" height="52" fill="none" stroke="#0B0B0D" strokeWidth="2" />
        <rect
          x="-26"
          y="-26"
          width="52"
          height="52"
          fill="none"
          stroke="#0B0B0D"
          strokeWidth="2"
          transform="rotate(45)"
        />
        <circle cx="0" cy="0" r="7" fill="#0B0B0D" />
      </g>
    </svg>
  );
}

export function PlateCutScene() {
  const reduced = useReducedMotion();
  const [pinned, setPinned] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const outerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const promptBoxRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  const plateRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const cutRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobilePromptRef = useRef<HTMLDivElement | null>(null);

  const { ref: viewRef, inView } = useInView<HTMLDivElement>(0.4, true);

  useEffect(() => {
    const compute = () => {
      setPinned(window.innerWidth >= 900 && !reduced);
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, [reduced]);

  // Desktop pinned scroll choreography — direct DOM transforms in one rAF loop
  useEffect(() => {
    if (!pinned) {
      setTypedCount(promptPhrase.length);
      return;
    }
    let raf = 0;
    let lastCount = -1;

    const update = () => {
      const outer = outerRef.current;
      if (!outer) return;
      const rect = outer.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const p = clamp01(-rect.top / scrollable);

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Synchronized opening progress shared identically by all four plates.
      const openProgress = ease(seg(p, 0, 0.28));
      const pA = openProgress;
      const pB = ease(seg(p, 0.3, 0.52));
      const dockPrompt = ease(seg(p, 0.74, 0.82));
      const pC = ease(seg(p, 0.82, 0.96));

      const rowSpacing = vw * 0.215;
      const cornerX = Math.min(vw * 0.355, 480);
      const cornerY = Math.min(vh * 0.265, 230);
      // Non-crossing pairing: plates 0 & 1 (left half) go to left corners, plates 2 & 3 (right half) go to right corners.
      // One goes up and one goes down on each side so trajectories never cross or overlap.
      const dirs = [
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ];
      const pinTilts = [-2.6, 2.1, -1.8, 2.8];
      const pinSpacing = vw * 0.226;
      const pinRowY = vh * 0.12;

      if (boardRef.current) {
        boardRef.current.style.transform = `perspective(1400px) rotateX(${(pC * 21).toFixed(2)}deg) rotateY(${(
          pC * -6
        ).toFixed(2)}deg)`;
      }

      for (let i = 0; i < 4; i++) {
        const el = plateRefs.current[i];
        const cutEl = cutRefs.current[i];
        if (!el) continue;

        // Gentle horizontal fan with zero overlap between opaque cards (no stacking on top of each other).
        const xStart = (i - 1.5) * (rowSpacing * 0.88);
        const xRow = (i - 1.5) * rowSpacing;
        const xCorner = dirs[i][0] * cornerX;
        const yCorner = dirs[i][1] * cornerY;
        const xPin = (i - 1.5) * pinSpacing;

        // Phase A: all four open and settle in a clean row together
        let x = lerp(xStart, xRow, pA);
        let y = 0;
        let sc = lerp(0.95, 1, pA);
        let rot = 0;

        // Phase B: part into open corners (synchronized after opening completes)
        x = lerp(x, xCorner, pB);
        y = lerp(y, yCorner, pB);
        sc = lerp(sc, vw < 1100 ? 0.42 : 0.5, pB);
        rot = lerp(rot, dirs[i][0] * 3, pB);

        // Phase C: pin in 3D board row (starts only after prompt has docked above)
        x = lerp(x, xPin, pC);
        y = lerp(y, pinRowY, pC);
        sc = lerp(sc, 0.74, pC);
        rot = lerp(rot, pinTilts[i] * 0.8, pC);

        const z = pC * (10 + i * 3);
        el.style.opacity = (0.6 + 0.4 * openProgress).toFixed(4);
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(1)}px) scale(${sc.toFixed(
          4
        )}) rotate(${rot.toFixed(2)}deg)`;

        if (cutEl) {
          // Identical symmetric inset and identical finish point for every card — zero partial jump.
          const clipAmt = ((1 - openProgress) * 18).toFixed(4);
          cutEl.style.clipPath = `inset(${clipAmt}% 0% ${clipAmt}% 0%)`;
        }
      }

      // Prompt box: appears only once plates have parted to corners, types cleanly, then docks before pin phase
      if (promptBoxRef.current) {
        const opIn = ease(seg(p, 0.53, 0.59));
        const dockY = lerp(0, -vh * 0.29, dockPrompt);
        promptBoxRef.current.style.opacity = opIn.toFixed(3);
        promptBoxRef.current.style.transform = `translate3d(0, ${dockY.toFixed(1)}px, 0)`;
      }

      const count = Math.round(ease(seg(p, 0.58, 0.72)) * promptPhrase.length);
      if (count !== lastCount) {
        lastCount = count;
        setTypedCount(count);
      }

      if (stageRef.current) {
        stageRef.current.style.setProperty('--pin-o', pC.toFixed(3));
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = pC.toFixed(3);
      }
      if (labelRef.current) {
        labelRef.current.style.opacity = (1 - pC * 0.5).toFixed(3);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pinned]);

  // Mobile / reduced non-pinned typewriter for non-reduced mobile viewports
  useEffect(() => {
    if (pinned || reduced) {
      setTypedCount(promptPhrase.length);
      return;
    }
    if (!inView) return;
    setTypedCount(0);
    let idx = 0;
    const id = window.setInterval(() => {
      idx += 1;
      setTypedCount(idx);
      if (idx >= promptPhrase.length) window.clearInterval(id);
    }, 36);
    return () => window.clearInterval(id);
  }, [pinned, reduced, inView]);

  // ---- NON-PINNED LAYOUT (mobile / tablet / reduced-motion) ----
  if (!pinned) {
    return (
      <section aria-label="Project plates and mindset" className="border-t border-rule bg-ink text-paper">
        <div ref={viewRef} className="shell py-20 sm:py-24">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span>Four Plates — Systems Index</span>
            <span>01 — 04</span>
          </div>

          <div ref={mobilePromptRef} className="mt-10 border border-rule bg-surface p-6 sm:p-10">
            <div className="font-mono text-[11px] tracking-[0.2em] text-accent">PROMPT</div>
            <p className="mt-4 font-sans text-[clamp(1.45rem,4.4vw,2.8rem)] font-semibold leading-tight tracking-[-0.03em] text-paper">
              <span className="mr-2 font-mono font-normal text-muted" aria-hidden="true">
                &gt;
              </span>
              <span>{typedCount >= promptPhrase.length ? promptPhrase : promptPhrase.slice(0, typedCount)}</span>
              <span
                aria-hidden="true"
                className={`ml-1 inline-block h-[0.9em] w-[0.45em] align-baseline bg-accent ${
                  reduced || typedCount >= promptPhrase.length ? '' : 'prompt-blink'
                }`}
              />
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {PLATES.map((pl, i) => (
              <a
                key={pl.num}
                href={pl.href}
                onClick={(e) => anchorClick(e, pl.href, reduced)}
                className="group block border border-rule bg-surface transition-colors hover:border-accent"
              >
                <div className="aspect-[220/190] w-full overflow-hidden border-b border-rule">
                  <MiniPlateArt kind={pl.art} />
                </div>
                <div className="flex items-center justify-between gap-2 p-3">
                  <span className="font-sans text-xs font-semibold text-paper sm:text-sm">{pl.label}</span>
                  <span className="font-mono text-[10px] text-muted">{pl.num}</span>
                </div>
                <span className="sr-only">Project {i + 1}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ---- PINNED DESKTOP CHOREOGRAPHY ----
  const cardW = 248;
  const cardH = 258;
  const centerStyle: CSSProperties = {
    left: '50%',
    top: '50%',
    width: `${cardW}px`,
    height: `${cardH}px`,
    marginLeft: `${-cardW / 2}px`,
    marginTop: `${-cardH / 2}px`,
  };

  return (
    <section
      ref={outerRef}
      aria-label="Four plates — scroll to part, reveal prompt, and pin in 3D"
      className="relative h-[300vh] bg-ink text-paper"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden"
        style={{ '--pin-o': 0 } as CSSProperties}
      >
        {/* Subtle background frame */}
        <div className="pointer-events-none absolute inset-x-[6vw] top-[13vh] bottom-[11vh] border border-rule/70" aria-hidden="true" />

        <div
          ref={labelRef}
          className="pointer-events-none absolute left-[6vw] right-[6vw] top-[10vh] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
        >
          <span className="bg-ink pr-3">Plate Sequence / 04</span>
          <span className="bg-ink pl-3">Scroll Choreography</span>
        </div>

        {/* 3D board wrapper */}
        <div
          ref={boardRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {PLATES.map((pl, i) => (
            <a
              key={pl.num}
              ref={(el) => {
                plateRefs.current[i] = el;
              }}
              href={pl.href}
              onClick={(e) => anchorClick(e, pl.href, reduced)}
              aria-label={`Jump to ${pl.label} project`}
              className="group pointer-events-auto absolute block border border-[#343440] bg-surface p-3 text-paper shadow-2xl will-change-transform"
              style={{ ...centerStyle, transformStyle: 'preserve-3d' }}
            >
              {/* Pin head outside clipped wrapper so clip-path never cuts it */}
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-[-8px] z-20 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#0B0B0D] bg-accent"
                style={{ opacity: 'var(--pin-o, 0)' }}
              />
              <div className="flex h-full w-full flex-col justify-between" ref={(el) => { cutRefs.current[i] = el; }}>
                <div className="aspect-[220/190] w-full overflow-hidden border border-[#2A2A34]">
                  <MiniPlateArt kind={pl.art} />
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="font-sans text-[15px] font-semibold tracking-[-0.01em] text-paper">
                    {pl.label}
                  </span>
                  <span className="font-mono text-[11px] text-accent">{pl.num}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Prompt box in center -> docks above pinboard */}
        <div
          ref={promptBoxRef}
          className="pointer-events-none relative z-20 flex flex-col items-center px-6 text-center"
          style={{ opacity: 0 }}
        >
          <div className="rounded-full border border-rule bg-ink/90 px-5 py-2 font-mono text-[10px] tracking-[0.26em] text-muted backdrop-blur">
            PROMPT
          </div>
          <p className="mt-5 whitespace-nowrap rounded-xl border border-rule bg-ink/90 px-5 py-3 font-sans text-[clamp(1.4rem,3.1vw,3.2rem)] font-semibold tracking-[-0.03em] text-paper backdrop-blur sm:px-7">
            <span className="mr-3 font-mono font-normal text-accent" aria-hidden="true">
              &gt;
            </span>
            <span>{promptPhrase.slice(0, typedCount)}</span>
            <span aria-hidden="true" className="prompt-blink ml-1.5 inline-block h-[0.85em] w-[0.42em] bg-accent align-baseline" />
          </p>
        </div>

        <div
          ref={hintRef}
          className="pointer-events-none absolute bottom-[6.5vh] left-0 right-0 text-center font-mono text-[11px] tracking-[0.18em] text-muted"
          style={{ opacity: 0 }}
        >
          Click any pinned plate to jump to its project
        </div>
      </div>
    </section>
  );
}
