/** Presenter tools: speaker notes, rhetoric lens, theme, fullscreen and the shortcut card. */
import { sections } from '../data/speech';
import { $, $$, store } from '../lib/dom';
import { onSectionChange } from '../lib/events';
import { registerShortcut } from './shortcuts';

export function initNotes(): void {
  const panel = $('[data-notes]');
  const text = $('[data-notes-text]');
  const title = $('[data-notes-section]');
  const toggles = $$<HTMLButtonElement>('[data-notes-toggle]');
  if (!panel || !text || !title) return;

  let currentId = sections[0]?.id ?? '';

  const fill = (): void => {
    const section = sections.find((s) => s.id === currentId);
    text.textContent = section?.notes ?? '';
    title.textContent = section?.label ?? '';
  };

  const setOpen = (open: boolean): void => {
    panel.hidden = !open;
    toggles.forEach((btn) => btn.setAttribute('aria-pressed', String(open)));
    if (open) fill();
  };

  toggles.forEach((btn) => btn.addEventListener('click', () => setOpen(panel.hidden)));
  $('[data-notes-close]')?.addEventListener('click', () => setOpen(false));
  registerShortcut(['n'], () => setOpen(panel.hidden));
  registerShortcut(['Escape'], () => setOpen(false));

  onSectionChange(({ id }) => {
    currentId = id;
    if (!panel.hidden) fill();
  });
}

const LENS_KEY = 'htd-lens';

export function initLens(): void {
  const root = document.documentElement;
  const toggles = $$<HTMLButtonElement>('[data-lens-toggle]');

  const apply = (on: boolean): void => {
    root.classList.toggle('lens-off', !on);
    toggles.forEach((btn) => btn.setAttribute('aria-pressed', String(on)));
    store.set(LENS_KEY, on ? 'on' : 'off');
  };

  const isOn = (): boolean => !root.classList.contains('lens-off');
  apply(store.get(LENS_KEY) !== 'off');
  toggles.forEach((btn) => btn.addEventListener('click', () => apply(!isOn())));
  registerShortcut(['r'], () => apply(!isOn()));
}

const THEME_KEY = 'htd-theme';

export function initTheme(): void {
  const root = document.documentElement;
  const btn = $<HTMLButtonElement>('[data-theme-toggle]');

  const apply = (theme: 'light' | 'dark'): void => {
    root.dataset.theme = theme;
    btn?.setAttribute('aria-pressed', String(theme === 'dark'));
    btn?.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  };

  apply(root.dataset.theme === 'dark' ? 'dark' : 'light');
  btn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    store.set(THEME_KEY, next);
  });
}

export function initFullscreen(): void {
  if (!document.fullscreenEnabled) return;
  registerShortcut(['f'], () => {
    const request = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
    request.catch(() => {
      /* refused by the browser (e.g. not triggered by a trusted gesture) — nothing to do */
    });
  });
}

export function initKeysCard(): void {
  const card = $('[data-keys]');
  if (!card) return;
  const toggles = $$<HTMLButtonElement>('[data-keys-toggle]');
  const setHidden = (hidden: boolean): void => {
    card.hidden = hidden;
    toggles.forEach((btn) => btn.setAttribute('aria-pressed', String(!hidden)));
  };
  $('[data-keys-close]', card)?.addEventListener('click', () => setHidden(true));
  toggles.forEach((btn) => btn.addEventListener('click', () => setHidden(!card.hidden)));
  registerShortcut(['?'], () => setHidden(!card.hidden));
  registerShortcut(['Escape'], () => setHidden(true));
}
