/** Loader shown once per session, then hands over to the hero animation. */
import { $, prefersReducedMotion, store } from '../lib/dom';

const KEY = 'htd-intro';
const DURATION_MS = 900;
const FONT_WAIT_MS = 1200;

/** Resolves when the intro is gone (immediately if it was already seen). */
export function runIntro(): Promise<void> {
  const root = document.documentElement;
  const el = $('.intro');
  const counter = $('[data-intro-count]');
  if (!el || root.classList.contains('intro-seen')) {
    el?.remove();
    return Promise.resolve();
  }

  const fontsReady = Promise.race([
    document.fonts.ready.then(() => undefined),
    new Promise<void>((resolve) => window.setTimeout(resolve, FONT_WAIT_MS)),
  ]);

  const counted = new Promise<void>((resolve) => {
    if (prefersReducedMotion() || !counter) {
      resolve();
      return;
    }
    const start = performance.now();
    const step = (now: number): void => {
      const p = Math.min(1, (now - start) / DURATION_MS);
      counter.textContent = String(Math.round((1 - (1 - p) ** 3) * 100));
      if (p < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
    // rAF is paused in background tabs; never let the intro block the page.
    window.setTimeout(resolve, DURATION_MS + 300);
  });

  return Promise.all([fontsReady, counted]).then(
    () =>
      new Promise<void>((resolve) => {
        store.set(KEY, 'seen', 'session');
        let finished = false;
        const finish = (): void => {
          if (finished) return;
          finished = true;
          el.remove();
          root.classList.add('intro-seen');
          resolve();
        };
        if (prefersReducedMotion()) {
          finish();
          return;
        }
        el.addEventListener('transitionend', finish, { once: true });
        // Safety net in case transitionend never fires (e.g. hidden tab).
        window.setTimeout(finish, 1200);
        el.classList.add('is-done');
      }),
  );
}
