import type { MouseEvent } from 'react';

export function goToHash(href: string, reduced: boolean) {
  if (!href.startsWith('#')) return;
  if (href === '#top') {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    try {
      history.pushState(null, '', '#top');
    } catch {
      // ignore sandboxed file origins
    }
    return;
  }
  const id = href.slice(1);
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    try {
      history.pushState(null, '', href);
    } catch {
      // ignore
    }
  }
}

export function anchorClick(e: MouseEvent<HTMLAnchorElement>, href: string, reduced: boolean) {
  if (!href.startsWith('#')) return;
  e.preventDefault();
  goToHash(href, reduced);
}
