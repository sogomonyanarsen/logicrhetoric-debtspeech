/**
 * Closing-line animation: the key words of the second line start where their
 * twins sit in the first line and cross over into place (A·B → B·A).
 */
import { $, $$, onFirstView, prefersReducedMotion } from '../lib/dom';

export function initChiasmus(): void {
  const root = $('[data-chiasm]');
  if (!root) return;
  const word = (key: string): HTMLElement | null => $(`[data-w="${key}"]`, root);
  const a1 = word('a1');
  const b1 = word('b1');
  const a2 = word('a2');
  const b2 = word('b2');
  const fillers = $$('.chiasm__f', root);
  if (!a1 || !b1 || !a2 || !b2) return;

  let running: Animation[] = [];

  const play = (): void => {
    if (prefersReducedMotion()) return;
    running.forEach((anim) => anim.cancel());

    const from = (el: HTMLElement, twin: HTMLElement): Keyframe => {
      const a = el.getBoundingClientRect();
      const b = twin.getBoundingClientRect();
      return { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px)`, opacity: 0.35 };
    };
    const timing: KeyframeAnimationOptions = {
      duration: 1500,
      delay: 450,
      easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
      fill: 'backwards',
    };

    running = [
      b2.animate([from(b2, b1), { transform: 'none', opacity: 1 }], timing),
      a2.animate([from(a2, a1), { transform: 'none', opacity: 1 }], timing),
      ...fillers.map((el) =>
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 1500, easing: 'ease-out', fill: 'backwards' }),
      ),
    ];
  };

  onFirstView([root], play, { threshold: 0.5 });
  $('[data-chiasm-replay]', root)?.addEventListener('click', play);
}
