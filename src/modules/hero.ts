/** Hero: the splitting rock, a gentle pointer parallax and the live Eurobond countdown. */
import { figures } from '../data/speech';
import { $, hasFinePointer, prefersReducedMotion, watchVisibility } from '../lib/dom';
import { countdownParts } from '../lib/format';

export function initHero(): { split: () => void } {
  const hero = $('#thesis');
  const stone = $('[data-stone]');
  const art = stone ? $<SVGSVGElement>('.stone__art', stone) : null;

  if (stone) {
    // Only animate (float, countdown) while the hero is on screen.
    watchVisibility(stone, (visible) => stone.classList.toggle('is-in', visible));
  }

  if (hero && art && hasFinePointer() && !prefersReducedMotion()) {
    let frame = 0;
    let x = 0;
    let y = 0;
    hero.addEventListener('pointermove', (event) => {
      x = event.clientX / window.innerWidth - 0.5;
      y = event.clientY / window.innerHeight - 0.5;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        art.style.transform = `translate3d(${(x * -18).toFixed(2)}px, ${(y * -12).toFixed(2)}px, 0)`;
      });
    });
    hero.addEventListener('pointerleave', () => {
      art.style.transform = '';
    });
  }

  initCountdown();
  return { split: () => stone?.classList.add('is-split') };
}

function initCountdown(): void {
  const box = $('[data-countdown]');
  if (!box) return;
  const parts = {
    days: $('[data-cd="days"]', box),
    hours: $('[data-cd="hours"]', box),
    minutes: $('[data-cd="minutes"]', box),
    seconds: $('[data-cd="seconds"]', box),
  };
  const target = Date.parse(figures.eurobond.dueDate);
  let interval = 0;

  const render = (): void => {
    const p = countdownParts(target, Date.now());
    if (parts.days) parts.days.textContent = p.days.toLocaleString('en-US');
    if (parts.hours) parts.hours.textContent = String(p.hours).padStart(2, '0');
    if (parts.minutes) parts.minutes.textContent = String(p.minutes).padStart(2, '0');
    if (parts.seconds) parts.seconds.textContent = String(p.seconds).padStart(2, '0');
  };

  render();
  watchVisibility(box, (visible) => {
    window.clearInterval(interval);
    if (visible) {
      render();
      interval = window.setInterval(render, 1000);
    }
  });
}
