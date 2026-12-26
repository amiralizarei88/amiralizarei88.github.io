import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Cursor() {
  const reduced = useReducedMotion();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(mq.matches && !reduced);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const hit = target?.closest?.('a, button, summary, [data-cursor="hover"]');
      setInteractive(Boolean(hit));
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const loop = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[320] will-change-transform"
        style={{ opacity: visible ? 1 : 0, transition: 'opacity .25s ease' }}
      >
        <div
          className="rounded-full border transition-all duration-300 ease-out"
          style={{
            width: interactive ? 48 : 26,
            height: interactive ? 48 : 26,
            marginLeft: interactive ? -24 : -13,
            marginTop: interactive ? -24 : -13,
            borderColor: interactive ? 'rgba(77,124,254,0.85)' : 'rgba(146,146,152,0.75)',
            backgroundColor: interactive ? 'rgba(77,124,254,0.08)' : 'transparent',
            transform: `scale(${pressed ? 0.85 : 1})`,
          }}
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[321] will-change-transform"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <div
          className="rounded-full bg-accent"
          style={{
            width: 4,
            height: 4,
            marginLeft: -2,
            marginTop: -2,
            opacity: interactive ? 0.9 : 0.55,
          }}
        />
      </div>
    </>
  );
}
