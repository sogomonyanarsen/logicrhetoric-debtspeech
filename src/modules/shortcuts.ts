/**
 * One keyboard listener for the whole app. Modules register handlers by key;
 * the listener stays out of the way of form controls and browser shortcuts.
 */

type Handler = (event: KeyboardEvent) => void;

const handlers = new Map<string, Handler[]>();

/** Keys a focused control already uses — we must not steal them. */
const CONTROL_KEYS: Record<string, readonly string[]> = {
  range: ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'],
  button: [' ', 'Enter'],
  link: [' ', 'Enter'],
};

function controlKind(target: EventTarget | null): keyof typeof CONTROL_KEYS | 'text' | null {
  if (!(target instanceof HTMLElement)) return null;
  if (target.isContentEditable || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) {
    return 'text';
  }
  if (target instanceof HTMLInputElement) return target.type === 'range' ? 'range' : 'text';
  if (target instanceof HTMLButtonElement) return 'button';
  if (target instanceof HTMLAnchorElement) return 'link';
  return null;
}

/** Registers `handler` for each key. Several handlers may share a key (e.g. Escape). */
export function registerShortcut(keys: readonly string[], handler: Handler): void {
  for (const key of keys) handlers.set(key, [...(handlers.get(key) ?? []), handler]);
}

export function initShortcuts(): void {
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;

    const kind = controlKind(event.target);
    if (kind === 'text') return;
    if (kind && CONTROL_KEYS[kind]?.includes(event.key)) return;

    const list = handlers.get(event.key) ?? handlers.get(event.key.toLowerCase());
    if (!list?.length) return;
    event.preventDefault();
    for (const handler of list) handler(event);
  });
}
