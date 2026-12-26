import {
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12, true);
  const style: CSSProperties = {
    transitionDelay: inView ? `${delay}ms` : '0ms',
    transform: inView ? 'translate3d(0,0,0)' : `translate3d(0,${y}px,0)`,
  };
  return (
    <div
      ref={ref}
      className={`reveal-item ${inView ? 'is-in' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

export interface RevealWord {
  text: string;
  className?: string;
}

export function WordReveal({
  words,
  className = '',
  active,
  baseDelay = 0,
  step = 55,
  duration = 820,
}: {
  words: RevealWord[];
  className?: string;
  active?: boolean;
  baseDelay?: number;
  step?: number;
  duration?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.2, true, '0px 0px -5% 0px');
  const shown = active !== undefined ? active : inView;

  return (
    <span ref={ref} className={`inline ${className}`}>
      {words.map((w, i) => (
        <span key={`${w.text}-${i}`}>
          <span className="wm-mask">
            <span
              className={`wm-inner ${w.className || ''}`}
              style={{
                transitionDuration: `${duration}ms`,
                transitionDelay: shown ? `${baseDelay + i * step}ms` : '0ms',
                transform: shown ? 'translate3d(0,0,0)' : 'translate3d(0,112%,0)',
              }}
            >
              {w.text}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}

export function Magnetic({
  children,
  className = '',
  strength = 0.22,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate3d(${Math.max(-10, Math.min(10, dx)).toFixed(1)}px, ${Math.max(-8, Math.min(8, dy)).toFixed(1)}px, 0)`;
  };

  const reset = () => {
    setActive(false);
    if (ref.current) ref.current.style.transform = 'translate3d(0,0,0)';
  };

  return (
    <div
      ref={ref}
      className={`magnetic-wrap inline-block ${className}`}
      data-mag-active={active ? '1' : '0'}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse' && !reduced) setActive(true);
      }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </div>
  );
}
