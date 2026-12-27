import { useCallback, useEffect, useRef, useState } from 'react';
import { navItems, identity } from '../data/portfolio';
import { Monogram } from './Logo';
import { anchorClick } from '../utils/scroll';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { lockBody } from '../utils/bodyLock';

export function Navbar({
  brandHidden,
  chromeRevealed,
}: {
  brandHidden: boolean;
  chromeRevealed: boolean;
}) {
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 36);
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${p})`;
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const ids = navItems.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!('IntersectionObserver' in window) || els.length === 0) return;
    const visible = new Map<string, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.intersectionRatio);
          else visible.delete(e.target.id);
        }
        let best = '';
        let bestRatio = 0;
        visible.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = id;
          }
        });
        setActive(best);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.3, 0.6] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const unlock = lockBody();
    const t = window.setTimeout(() => firstLinkRef.current?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        menuBtnRef.current?.focus({ preventScroll: true });
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        ).filter((el) => el.offsetParent !== null);
        // Include header toggle button in tab loop so keyboard users can close via toggle too
        const all = menuBtnRef.current ? [menuBtnRef.current, ...focusables] : focusables;
        if (all.length === 0) return;
        const first = all[0];
        const last = all[all.length - 1];
        const cur = document.activeElement as HTMLElement | null;
        if (e.shiftKey && (cur === first || !all.includes(cur as HTMLElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && cur === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      unlock();
    };
  }, [open]);

  const closeMenu = useCallback(() => setOpen(false), []);

  const navChromeOpacity = chromeRevealed ? 1 : 0;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[120] transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? 'border-b border-rule bg-ink/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        {/* Scroll progress line */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-accent will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        <div
          className={`shell flex items-center justify-between transition-[height] duration-500 ${
            scrolled ? 'h-[64px]' : 'h-[78px] max-lg:h-[68px]'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => anchorClick(e, '#top', reduced)}
            aria-label="Amirali Zarei — Back to top"
            className="group inline-flex items-center gap-[15px] py-2"
            style={{
              opacity: brandHidden ? 0 : 1,
            }}
          >
            <Monogram
              id="nav-monogram-target"
              className="block shrink-0"
              style={{
                width: 'var(--nav-mono-w, 36px)',
                aspectRatio: '146 / 116',
                height: 'auto',
              }}
            />
            <span id="nav-wordmark-target" className="brand-wordmark">
              AMIRALI ZAREI
            </span>
          </a>

          {/* Desktop links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
            style={{
              opacity: navChromeOpacity,
              transform: navChromeOpacity ? 'translateY(0)' : 'translateY(-8px)',
              transition: 'opacity .6s ease, transform .6s cubic-bezier(.22,1,.36,1)',
            }}
          >
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => anchorClick(e, item.href, reduced)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`nav-link group relative py-2 font-sans text-[13px] font-medium tracking-[0.06em] transition-colors duration-300 ${
                    isActive ? 'text-paper' : 'text-[#B5B5BC] hover:text-paper'
                  }`}
                >
                  <span className="mr-1.5 font-mono text-[10px] text-muted">{item.number}</span>
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-accent transition-all duration-300 ease-out ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div
            className="hidden lg:block"
            style={{
              opacity: navChromeOpacity,
              transition: 'opacity .7s ease .25s',
            }}
          >
            <a
              href="#contact"
              onClick={(e) => anchorClick(e, '#contact', reduced)}
              className="btn-pill inline-flex items-center gap-2.5 rounded-full border border-[#3A3A44] bg-ink/40 px-5 py-2.5 font-sans text-[12px] font-medium tracking-[0.08em] text-paper transition-all duration-300 hover:border-paper hover:bg-paper hover:text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Get in Touch
            </a>
          </div>

          {/* Mobile / tablet menu button — sits above mobile overlay */}
          <button
            ref={menuBtnRef}
            type="button"
            className="relative z-[135] flex h-11 w-11 items-center justify-center rounded-full border border-rule bg-ink/70 text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav-overlay"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((v) => !v)}
            style={{
              opacity: navChromeOpacity,
            }}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                  open ? 'translate-y-[5px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                  open ? '-translate-y-[5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen mobile navigation overlay */}
      <div
        id="mobile-nav-overlay"
        ref={panelRef}
        aria-hidden={!open}
        className={`fixed inset-0 z-[110] flex flex-col bg-ink lg:hidden ${
          open ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
        style={{
          clipPath: open ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
          transition: reduced ? 'none' : 'clip-path .65s cubic-bezier(.76,0,.24,1), visibility 0s linear ' + (open ? '0s' : '.65s'),
        }}
      >
        <div className="shell flex h-full flex-col justify-between pb-10 pt-28">
          <nav aria-label="Mobile navigation" className="flex flex-col border-t border-rule">
            {navItems.map((item, i) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => {
                    closeMenu();
                    anchorClick(e, item.href, reduced);
                  }}
                  className="group flex items-baseline justify-between border-b border-rule py-4 text-paper transition-colors"
                  style={{
                    transform: open ? 'translateY(0)' : 'translateY(26px)',
                    opacity: open ? 1 : 0,
                    transition: reduced
                      ? 'none'
                      : `transform .6s cubic-bezier(.22,1,.36,1) ${120 + i * 55}ms, opacity .5s ease ${120 + i * 55}ms`,
                  }}
                >
                  <span className="font-sans text-[clamp(2.1rem,9vw,3.4rem)] font-semibold uppercase leading-none tracking-[-0.03em] group-active:text-accent">
                    {item.label}
                  </span>
                  <span className={`font-mono text-xs ${isActive ? 'text-accent' : 'text-muted'}`}>
                    {item.number}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={identity.emailHref}
              tabIndex={open ? 0 : -1}
              className="break-all font-mono text-xs tracking-wide text-paper underline decoration-accent underline-offset-4"
            >
              {identity.email}
            </a>
            <div className="flex items-center justify-between text-xs font-mono text-muted">
              <a
                href={identity.github}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                className="hover:text-paper"
              >
                GitHub ↗
              </a>
              <span>{identity.gradeLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
