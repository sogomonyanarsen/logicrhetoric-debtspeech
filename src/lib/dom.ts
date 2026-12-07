/** Small, typed DOM helpers shared by the feature modules. */

export function $<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}

export function $$<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

type Attrs = Record<string, string | number | boolean | undefined>;
type Child = Node | string | null | undefined | false;

/** Creates an HTML element. Text children are inserted as text, never parsed as HTML. */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  setAttrs(el, attrs);
  for (const child of children) {
    if (child !== null && child !== undefined && child !== false) el.append(child);
  }
  return el;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

/** Creates an SVG element. */
export function s<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: Child[]
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  setAttrs(el, attrs);
  for (const child of children) {
    if (child !== null && child !== undefined && child !== false) el.append(child);
  }
  return el;
}

/** `<svg class="ico"><use href="#id"></svg>` */
export function icon(id: string, className = 'ico'): SVGSVGElement {
  return s('svg', { class: className, 'aria-hidden': 'true' }, s('use', { href: `#${id}` }));
}

function setAttrs(el: Element, attrs: Attrs): void {
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === false) continue;
    el.setAttribute(key, value === true ? '' : String(value));
  }
}

export const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const hasFinePointer = (): boolean => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Calls `onEnter` once, the first time each element scrolls into view. */
export function onFirstView(
  elements: Iterable<Element>,
  onEnter: (el: Element) => void,
  options: IntersectionObserverInit = { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
): void {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      onEnter(entry.target);
    }
  }, options);
  for (const el of elements) observer.observe(el);
}

/** Calls `onChange` every time an element enters or leaves the viewport. */
export function watchVisibility(el: Element, onChange: (visible: boolean) => void, rootMargin = '0px'): void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) onChange(entry.isIntersecting);
    },
    { rootMargin },
  );
  observer.observe(el);
}

/** localStorage / sessionStorage that never throws (private mode, blocked storage). */
export const store = {
  get(key: string, area: 'local' | 'session' = 'local'): string | null {
    try {
      return (area === 'local' ? localStorage : sessionStorage).getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string, area: 'local' | 'session' = 'local'): void {
    try {
      (area === 'local' ? localStorage : sessionStorage).setItem(key, value);
    } catch {
      /* storage unavailable — the feature still works for this visit */
    }
  },
  remove(key: string, area: 'local' | 'session' = 'local'): void {
    try {
      (area === 'local' ? localStorage : sessionStorage).removeItem(key);
    } catch {
      /* ignore */
    }
  },
};

/** Paints the filled part of a range input's track (WebKit has no ::range-progress). */
export function paintRange(input: HTMLInputElement): void {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const pct = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--fill', `${pct}%`);
}
