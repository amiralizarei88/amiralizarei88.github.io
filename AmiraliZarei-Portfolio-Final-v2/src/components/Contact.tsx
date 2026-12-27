import { useState } from 'react';
import { identity } from '../data/portfolio';
import { Magnetic, Reveal, WordReveal } from './Motion';
import { anchorClick } from '../utils/scroll';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Contact({ onReplayIntro }: { onReplayIntro: () => void }) {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(identity.email);
      } else {
        const ta = document.createElement('textarea');
        ta.value = identity.email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-anchor relative overflow-hidden bg-ink text-paper"
      aria-labelledby="contact-heading"
    >
      {/* Faint architectural grid */}
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true">
        <svg className="h-full w-full">
          <defs>
            <pattern id="contact-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#F3F3F0" strokeOpacity="0.028" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#contact-grid)" />
        </svg>
      </div>

      <div className="shell relative z-10 pt-24 sm:pt-32 lg:pt-40">
        <Reveal className="flex items-center justify-between border-t border-rule pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span>{identity.contactLabel}</span>
          <span>{identity.contactKicker}</span>
        </Reveal>

        {/* Final headline */}
        <h2
          id="contact-heading"
          className="mt-12 font-sans text-[clamp(2.9rem,9vw,9rem)] font-semibold uppercase leading-[0.92] tracking-[-0.05em] text-paper sm:mt-16"
        >
          <span className="block">
            <WordReveal words={[{ text: "LET'S" }, { text: 'BUILD' }]} step={80} duration={900} />
          </span>
          <span className="block">
            <WordReveal words={[{ text: 'SOMETHING' }]} baseDelay={120} step={80} duration={900} />
          </span>
          <span className="mt-2 block">
            <WordReveal
              words={[
                {
                  text: 'MEANINGFUL.',
                  className: 'font-serif font-normal italic normal-case tracking-[-0.02em] text-[0.98em]',
                },
              ]}
              baseDelay={200}
              duration={1000}
            />
          </span>
        </h2>

        {/* Subtitle & CTAs */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-[42ch] text-[17px] leading-[1.75] text-muted sm:text-lg">
              {identity.contactSubtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.2}>
                <a
                  href={identity.emailHref}
                  className="btn-solid group inline-flex items-center gap-5 rounded-full bg-paper px-8 py-4 font-sans text-sm font-semibold text-ink"
                >
                  Get in Touch
                  <span className="arrow-diagonal inline-block font-mono text-base" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-3 rounded-full border border-[#3B3B46] px-6 py-4 font-mono text-xs text-paper transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {copied ? 'Copied email ✓' : 'Copy email'}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>

          {/* Direct contact links */}
          <div className="lg:col-span-7 lg:pl-10">
            <div className="divide-y divide-rule border-y border-rule">
              <a
                href={identity.emailHref}
                className="group flex flex-wrap items-center justify-between gap-3 py-6"
              >
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Email</span>
                  <span className="mt-2 block break-all font-sans text-xl font-semibold tracking-[-0.02em] text-paper transition-colors group-hover:text-accent sm:text-2xl md:text-3xl">
                    {identity.email}
                  </span>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-rule font-mono text-lg text-paper transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white" aria-hidden="true">
                  ↗
                </span>
              </a>

              <a
                href={identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-wrap items-center justify-between gap-3 py-6"
              >
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">GitHub</span>
                  <span className="mt-2 block font-sans text-xl font-semibold tracking-[-0.02em] text-paper transition-colors group-hover:text-accent sm:text-2xl md:text-3xl">
                    github.com/amiralizarei88
                  </span>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-rule font-mono text-lg text-paper transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Brand signature & original asset downloads */}
        {/* Bottom bar */}
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-rule py-8 text-xs text-muted sm:mt-24">
          <p className="font-sans text-[12.5px]">{identity.copyright}</p>
          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px]">
            <button
              type="button"
              onClick={onReplayIntro}
              className="transition-colors hover:text-paper"
            >
              Replay intro
            </button>
            <a
              href="#top"
              onClick={(e) => anchorClick(e, '#top', reduced)}
              className="inline-flex items-center gap-2 text-paper transition-colors hover:text-accent"
            >
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
