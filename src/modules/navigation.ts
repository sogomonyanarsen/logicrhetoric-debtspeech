/**
 * Section navigation: builds the side index and section headings, tracks the
 * active section and moves between sections with keys, clickers and buttons.
 */
import { sections, type Section } from '../data/speech';
import { $, $$, h, prefersReducedMotion } from '../lib/dom';
import { emitSectionChange } from '../lib/events';
import { formatClock } from '../lib/format';
import { registerShortcut } from './shortcuts';

/** How long a programmatic scroll is treated as “in flight” (ms). */
const PENDING_MS = 900;

interface NavState {
  els: HTMLElement[];
  active: number;
  initialised: boolean;
  pendingTarget: number | null;
  pendingSince: number;
}

const pad = (n: number): string => String(n).padStart(2, '0');

function sectionMeta(id: string): Section | undefined {
  return sections.find((s) => s.id === id);
}

function buildHeads(els: HTMLElement[]): void {
  els.forEach((el, i) => {
    const head = $('[data-sec-head]', el);
    const meta = sectionMeta(el.id);
    if (!head || !meta) return;
    head.setAttribute('data-reveal', '');
    head.append(
      h('span', { class: 'mono sec__num' }, `§${pad(i)}`),
      h('span', { class: 'mono' }, meta.label),
      h('span', { class: 'sec__rule', 'aria-hidden': 'true' }),
      h('span', { class: 'mono sec__time' }, meta.seconds > 0 ? `≈ ${formatClock(meta.seconds)}` : 'Appendix'),
    );
  });
}

function buildIndex(els: HTMLElement[], go: (i: number) => void): HTMLButtonElement[] {
  const list = $('[data-index-list]');
  if (!list) return [];
  return els.map((el, i) => {
    const label = sectionMeta(el.id)?.label ?? el.id;
    const btn = h(
      'button',
      { class: 'index__btn', type: 'button', 'aria-label': `Go to section ${i}: ${label}` },
      h('span', { class: 'index__label' }, label),
      h('span', {}, pad(i)),
    );
    btn.addEventListener('click', () => go(i));
    list.append(h('li', {}, btn));
    return btn;
  });
}

export function initNavigation(): { goTo: (index: number) => void } {
  const state: NavState = {
    els: $$<HTMLElement>('[data-section]'),
    active: 0,
    initialised: false,
    pendingTarget: null,
    pendingSince: 0,
  };
  const { els } = state;
  const behavior = (): ScrollBehavior => (prefersReducedMotion() ? 'auto' : 'smooth');

  const goTo = (index: number): void => {
    const target = Math.max(0, Math.min(els.length - 1, index));
    state.pendingTarget = target;
    state.pendingSince = performance.now();
    els[target]?.scrollIntoView({ behavior: behavior(), block: 'start' });
  };

  /** The section to step from: a scroll still in flight wins over the observed one. */
  const base = (): number =>
    state.pendingTarget !== null && performance.now() - state.pendingSince < PENDING_MS
      ? state.pendingTarget
      : state.active;

  const next = (): void => {
    const current = base();
    const el = els[current];
    const inFlight = state.pendingTarget !== null && performance.now() - state.pendingSince < PENDING_MS;
    // A section taller than the screen is revealed page by page before moving on.
    if (el && !inFlight) {
      const overflow = el.getBoundingClientRect().bottom - window.innerHeight;
      if (overflow > window.innerHeight * 0.15) {
        window.scrollBy({ top: Math.min(overflow, window.innerHeight * 0.85), behavior: behavior() });
        return;
      }
    }
    goTo(current + 1);
  };

  const prev = (): void => {
    const current = base();
    const el = els[current];
    const inFlight = state.pendingTarget !== null && performance.now() - state.pendingSince < PENDING_MS;
    if (el && !inFlight && el.getBoundingClientRect().top < -48) {
      goTo(current);
      return;
    }
    goTo(current - 1);
  };

  buildHeads(els);
  const indexButtons = buildIndex(els, goTo);
  const prevBtn = $<HTMLButtonElement>('[data-nav-prev]');
  const nextBtn = $<HTMLButtonElement>('[data-nav-next]');
  prevBtn?.addEventListener('click', prev);
  nextBtn?.addEventListener('click', next);

  const setActive = (index: number): void => {
    if (index < 0 || (index === state.active && state.initialised)) return;
    state.active = index;
    state.initialised = true;
    indexButtons.forEach((btn, i) => btn.setAttribute('aria-current', String(i === index)));
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === els.length - 1;
    const id = els[index]?.id ?? '';
    if (id && location.hash !== `#${id}`) history.replaceState(null, '', index === 0 ? location.pathname + location.search : `#${id}`);
    emitSectionChange({ index, id });
  };

  // The active section is the one crossing the middle of the viewport.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(els.indexOf(entry.target as HTMLElement));
      }
    },
    { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
  );
  els.forEach((el) => observer.observe(el));

  registerShortcut(['ArrowRight', 'ArrowDown', 'PageDown', ' '], (e) => (e.shiftKey && e.key === ' ' ? prev() : next()));
  registerShortcut(['ArrowLeft', 'ArrowUp', 'PageUp'], prev);
  registerShortcut(['Home'], () => goTo(0));
  registerShortcut(['End'], () => goTo(els.length - 1));
  for (let n = 0; n <= 9; n += 1) registerShortcut([String(n)], () => goTo(n));

  if (prevBtn) prevBtn.disabled = true;
  return { goTo };
}
