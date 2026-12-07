/** Device cards per section, the device index with appeal filter, the appeals chart and references. */
import { devices, references, sections, type Appeal, type Device } from '../data/speech';
import { $, $$, h, icon } from '../lib/dom';

const APPEAL_LABEL: Record<Appeal, string> = {
  logos: 'Logos',
  pathos: 'Pathos',
  ethos: 'Ethos',
  kairos: 'Kairos',
};

function deviceCard(device: Device, index: number): HTMLElement {
  const body = h(
    'div',
    { class: 'dev__body', id: `dev-${device.id}` },
    h('p', { class: 'dev__quote' }, `“${device.quote}”`),
    h('p', { class: 'dev__effect' }, device.effect),
  );
  const toggle = h(
    'button',
    {
      class: 'dev__toggle',
      type: 'button',
      'aria-expanded': 'true',
      'aria-controls': body.id,
      'aria-label': `Collapse ${device.name} card`,
    },
    '×',
  );
  const card = h(
    'article',
    { class: 'dev', 'data-appeal': device.appeal, 'data-reveal': '', style: `--d: ${index + 1}` },
    h(
      'div',
      { class: 'dev__bar' },
      h('span', { class: 'dev__name mono' }, icon('i-spark'), `Device · ${device.name}`),
      h('span', { class: 'appeal-tag mono', 'data-appeal': device.appeal }, APPEAL_LABEL[device.appeal]),
      toggle,
    ),
    body,
  );
  toggle.addEventListener('click', () => {
    const collapsed = card.dataset.collapsed === 'true';
    card.dataset.collapsed = String(!collapsed);
    toggle.setAttribute('aria-expanded', String(collapsed));
    toggle.setAttribute('aria-label', `${collapsed ? 'Collapse' : 'Expand'} ${device.name} card`);
    toggle.textContent = collapsed ? '×' : '+';
  });
  return card;
}

export function initDeviceCards(): void {
  for (const container of $$('[data-devices]')) {
    const list = devices.filter((d) => d.section === container.dataset.devices);
    container.append(...list.map(deviceCard));
  }
}

export function initDeviceIndex(): void {
  const list = $('[data-device-index]');
  const filter = $('[data-device-filter]');
  if (!list) return;

  const rows = devices.map((device, i) => {
    const sectionIndex = sections.findIndex((sec) => sec.id === device.section);
    const sectionLabel = sections[sectionIndex]?.label ?? device.section;
    const row = h(
      'li',
      { class: 'device-row', 'data-appeal': device.appeal },
      h('span', { class: 'mono device-row__num' }, String(i + 1).padStart(2, '0')),
      h(
        'span',
        { class: 'device-row__name' },
        device.name,
        h('span', { class: 'appeal-tag mono', 'data-appeal': device.appeal }, APPEAL_LABEL[device.appeal]),
      ),
      h('span', { class: 'device-row__quote' }, `“${device.quote}”`),
      h('span', { class: 'device-row__effect' }, device.effect),
      h(
        'a',
        { class: 'mono device-row__link', href: `#${device.section}`, 'data-nav-link': '' },
        `§${String(sectionIndex).padStart(2, '0')} ${sectionLabel} ↗`,
      ),
    );
    list.append(row);
    return row;
  });

  if (!filter) return;
  const chips = $$<HTMLButtonElement>('[data-filter]', filter);
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      const value = chip.dataset.filter ?? 'all';
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      rows.forEach((row) => {
        row.hidden = value !== 'all' && row.dataset.appeal !== value;
      });
    });
  }
}

export function initAppeals(): void {
  const box = $('[data-appeals]');
  if (!box) return;
  const counts = (Object.keys(APPEAL_LABEL) as Appeal[]).map((appeal) => ({
    appeal,
    count: devices.filter((d) => d.appeal === appeal).length,
  }));
  const max = Math.max(...counts.map((c) => c.count));
  counts.forEach(({ appeal, count }, i) => {
    box.append(
      h(
        'div',
        { class: 'appeal-row', 'data-appeal': appeal, role: 'img', 'aria-label': `${APPEAL_LABEL[appeal]}: ${count} devices` },
        h('span', { class: 'mono' }, APPEAL_LABEL[appeal]),
        h(
          'span',
          { class: 'appeal-row__track' },
          h('span', { class: 'appeal-row__fill', style: `--v: ${count / max}; --i: ${i}` }),
        ),
        h('b', {}, String(count)),
      ),
    );
  });
}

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
