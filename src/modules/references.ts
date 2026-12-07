/** Renders the APA reference list from the data file. */
import { references } from '../data/speech';
import { $, h } from '../lib/dom';

export function initReferences(): void {
  const list = $('[data-references]');
  if (!list) return;
  for (const ref of references) {
    list.append(
      h(
        'li',
        {},
        h(
          'span',
          {},
          ref.citation,
          h('br'),
          h('a', { href: ref.url, target: '_blank', rel: 'noopener noreferrer' }, `${ref.url} ↗`),
        ),
      ),
    );
  }
}
