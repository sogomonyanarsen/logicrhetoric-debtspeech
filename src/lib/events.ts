/** Typed app-wide events, dispatched on `document`. */

export interface SectionChangeDetail {
  index: number;
  id: string;
}

const SECTION_CHANGE = 'htd:sectionchange';

export function emitSectionChange(detail: SectionChangeDetail): void {
  document.dispatchEvent(new CustomEvent<SectionChangeDetail>(SECTION_CHANGE, { detail }));
}

export function onSectionChange(handler: (detail: SectionChangeDetail) => void): void {
  document.addEventListener(SECTION_CHANGE, (event) => {
    handler((event as CustomEvent<SectionChangeDetail>).detail);
  });
}
