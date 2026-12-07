/**
 * Five-minute speech timer with pacing against each section's time budget.
 * Time is derived from wall-clock timestamps, so it stays exact in background
 * tabs and survives an accidental reload (kept in sessionStorage).
 */
import { sections, SPEECH_SECONDS } from '../data/speech';
import { $, h, store } from '../lib/dom';
import { onSectionChange } from '../lib/events';
import { expectedSectionIndex } from '../lib/finance';
import { formatClock } from '../lib/format';
import { registerShortcut } from './shortcuts';

const STORAGE_KEY = 'htd-timer';
const WARN_AT = 60;
const TICK_MS = 250;

interface Persisted {
  /** Seconds accumulated before the current run. */
  banked: number;
  /** Epoch ms when the current run started, or null when stopped. */
  runningSince: number | null;
}

type Phase = 'normal' | 'warn' | 'over';

export function initTimer(): void {
  const root = $('[data-timer]');
  const toggleBtn = $<HTMLButtonElement>('[data-timer-toggle]');
  const resetBtn = $<HTMLButtonElement>('[data-timer-reset]');
  const valueEl = $('[data-timer-value]');
  const statusEl = $('[data-timer-status]');
  const fillEl = $('[data-pace-fill]');
  const segmentsEl = $('[data-pace-segments]');
  if (!root || !toggleBtn || !resetBtn || !valueEl || !statusEl) return;

  const timed = sections.filter((s) => s.seconds > 0);
  const segments = timed.map((s) => {
    const seg = h('span', { class: 'pace__seg', style: `--w: ${s.seconds}` });
    segmentsEl?.append(seg);
    return seg;
  });

  let state: Persisted = restore();
  let activeIndex = 0;
  let interval = 0;

  const elapsed = (): number =>
    state.banked + (state.runningSince === null ? 0 : (Date.now() - state.runningSince) / 1000);

  const render = (): void => {
    const t = elapsed();
    const remaining = SPEECH_SECONDS - t;
    const running = state.runningSince !== null;
    const phase: Phase = remaining < 0 ? 'over' : remaining <= WARN_AT ? 'warn' : 'normal';

    valueEl.textContent = remaining < 0 ? `+${formatClock(-remaining)}` : formatClock(Math.ceil(remaining));
    root.dataset.state = running ? 'running' : t > 0 ? 'paused' : 'idle';
    root.dataset.phase = phase;
    document.documentElement.dataset.timerState = phase;
    toggleBtn.setAttribute('aria-label', running ? 'Pause speech timer' : 'Start speech timer');
    fillEl?.style.setProperty('--progress', String(Math.min(1, t / SPEECH_SECONDS)));

    const expected = expectedSectionIndex(t, sections);
    root.dataset.pace = 'ok';
    if (!running) {
      statusEl.textContent = t > 0 ? 'Paused · T to resume' : 'Press T to start';
    } else if (phase === 'over') {
      statusEl.textContent = 'Time — wrap up';
    } else if (activeIndex < expected) {
      root.dataset.pace = 'behind';
      statusEl.textContent = `Behind · aim for §${String(expected).padStart(2, '0')}`;
    } else if (activeIndex > expected + 1) {
      statusEl.textContent = 'Ahead of plan';
    } else {
      statusEl.textContent = 'On pace';
    }
  };

  const persist = (): void => {
    if (state.banked === 0 && state.runningSince === null) store.remove(STORAGE_KEY, 'session');
    else store.set(STORAGE_KEY, JSON.stringify(state), 'session');
  };

  const start = (): void => {
    if (state.runningSince !== null) return;
    state = { ...state, runningSince: Date.now() };
    window.clearInterval(interval);
    interval = window.setInterval(render, TICK_MS);
    persist();
    render();
  };

  const pause = (): void => {
    if (state.runningSince === null) return;
    state = { banked: elapsed(), runningSince: null };
    window.clearInterval(interval);
    persist();
    render();
  };

  const reset = (): void => {
    window.clearInterval(interval);
    state = { banked: 0, runningSince: null };
    persist();
    render();
  };

  const toggle = (): void => (state.runningSince === null ? start() : pause());

  toggleBtn.addEventListener('click', toggle);
  resetBtn.addEventListener('click', reset);
  // Shift+T resets; some keyboards/layouts report it as 't' with shiftKey.
  registerShortcut(['t', 'T'], (event) => (event.shiftKey ? reset() : toggle()));

  onSectionChange(({ id }) => {
    const idx = sections.findIndex((s) => s.id === id);
    // Appendix sections count as “past the end” of the timed speech.
    activeIndex = idx >= timed.length ? timed.length : Math.max(0, idx);
    segments.forEach((seg, i) => seg.classList.toggle('is-current', i === activeIndex));
    render();
  });

  if (state.runningSince !== null) {
    interval = window.setInterval(render, TICK_MS);
  }
  render();
}

function restore(): Persisted {
  const raw = store.get(STORAGE_KEY, 'session');
  if (!raw) return { banked: 0, runningSince: null };
  try {
    const parsed = JSON.parse(raw) as Partial<Persisted>;
    const banked = typeof parsed.banked === 'number' && parsed.banked >= 0 ? parsed.banked : 0;
    const runningSince = typeof parsed.runningSince === 'number' ? parsed.runningSince : null;
    return { banked, runningSince };
  } catch {
    return { banked: 0, runningSince: null };
  }
}
