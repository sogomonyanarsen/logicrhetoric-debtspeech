/** Scroll reveals, number counters and the waffle chart. */
import { $$, onFirstView, prefersReducedMotion } from '../lib/dom';

export function initReveal(): void {
  const targets = $$('[data-reveal]');
  onFirstView(targets, (el) => el.classList.add('is-in'));
}

/** Pauses the marquee whenever it is off screen. */
export function initMarquee(): void {
  for (const el of $$('.marquee')) {
    new IntersectionObserver(([entry]) => el.classList.toggle('is-in', Boolean(entry?.isIntersecting))).observe(el);
  }
}

export function initWaffles(): void {
  for (const el of $$('[data-waffle]')) {
    const count = Number(el.dataset.waffle);
    if (!Number.isFinite(count) || count <= 0) continue;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const cell = document.createElement('i');
      cell.style.setProperty('--i', String(i));
      frag.append(cell);
    }
    el.setAttribute('aria-hidden', 'true');
    el.append(frag);
  }
}

const easeOutCubic = (t: number): number => 1 - (1 - t) ** 3;

export function initCounters(): void {
  const els = $$('[data-count-to]');
  const render = (el: HTMLElement, value: number, decimals: number): void => {
    el.textContent = `${el.dataset.prefix ?? ''}${value.toFixed(decimals)}${el.dataset.suffix ?? ''}`;
  };

  onFirstView(
    els,
    (node) => {
      const el = node as HTMLElement;
      const target = Number(el.dataset.countTo);
      if (!Number.isFinite(target)) return;
      const decimals = (el.dataset.countTo?.split('.')[1] ?? '').length;
      if (prefersReducedMotion()) {
        render(el, target, decimals);
        return;
      }
      const duration = 1300;
      const start = performance.now();
      const step = (now: number): void => {
        const t = Math.min(1, (now - start) / duration);
        render(el, target * easeOutCubic(t), decimals);
        if (t < 1) requestAnimationFrame(step);
      };
      render(el, 0, decimals);
      requestAnimationFrame(step);
      // rAF pauses in background tabs: make sure the final value always lands.
      window.setTimeout(() => render(el, target, decimals), duration + 100);
    },
    { threshold: 0.6 },
  );
}
