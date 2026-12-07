/** The three “Try it” widgets: interest calculator, exchange-rate slider and repayment plan. */
import { figures } from '../data/speech';
import { $, $$, paintRange, s } from '../lib/dom';
import { annualInterest, localCostOfForeignDebt, repaymentPlan, yearsToReach } from '../lib/finance';
import { formatAmdBillions, formatPercent, formatUsd } from '../lib/format';

/* ---------- Interest on one $750M bond ---------- */

export function initInterestCalc(): void {
  const root = $('[data-interest-calc]');
  if (!root) return;
  const input = $<HTMLInputElement>('[data-rate-input]', root);
  const out = $('[data-rate-out]', root);
  const baseOut = $('[data-base-out]', root);
  const curOut = $('[data-cur-out]', root);
  const curLabel = $('[data-cur-label]', root);
  const baseBar = $('[data-bar-base]', root);
  const curBar = $('[data-bar-cur]', root);
  const result = $('[data-calc-result]', root);
  const presets = $$<HTMLButtonElement>('[data-rate]', root);
  if (!input || !result) return;

  const principal = figures.eurobond.amountUsd;
  const baseRate = figures.rates[0].percent;
  const maxInterest = annualInterest(principal, Number(input.max));
  const baseInterest = annualInterest(principal, baseRate);

  const update = (): void => {
    const rate = Number(input.value);
    const interest = annualInterest(principal, rate);
    const diff = interest - baseInterest;
    paintRange(input);
    if (out) out.textContent = `${rate.toFixed(1)}%`;
    if (curLabel) curLabel.textContent = `At ${rate.toFixed(1)}%`;
    if (baseOut) baseOut.textContent = formatUsd(baseInterest);
    if (curOut) curOut.textContent = formatUsd(interest);
    baseBar?.style.setProperty('--v', String(baseInterest / maxInterest));
    curBar?.style.setProperty('--v', String(interest / maxInterest));
    presets.forEach((btn) => btn.setAttribute('aria-pressed', String(Number(btn.dataset.rate) === rate)));

    result.replaceChildren();
    const strong = document.createElement('strong');
    if (Math.abs(diff) < 500_000) {
      result.append('Same cost as at the 2021 rate.');
      return;
    }
    strong.textContent = diff > 0 ? `+${formatUsd(diff)} every year` : `${formatUsd(diff)} a year`;
    result.append(strong, diff > 0 ? ' for the same money, compared with 2021.' : ' compared with the 2021 rate.');
  };

  input.addEventListener('input', update);
  presets.forEach((btn) =>
    btn.addEventListener('click', () => {
      input.value = btn.dataset.rate ?? input.value;
      update();
    }),
  );
  update();
}

/* ---------- Foreign-currency debt vs. a weaker dram ---------- */

/** Illustrative exchange rate (drams per dollar) used only for this demo. */
const ILLUSTRATIVE_RATE = 390;

const MOODS = [
  { max: 4, key: 'calm', text: 'Sleeping soundly' },
  { max: 14, key: 'restless', text: 'Restless night' },
  { max: Number.POSITIVE_INFINITY, key: 'awake', text: 'Wide awake' },
] as const;

export function initFx(): void {
  const root = $('[data-fx]');
  if (!root) return;
  const input = $<HTMLInputElement>('[data-fx-input]', root);
  const out = $('[data-fx-out]', root);
  const cost = $('[data-fx-cost]', root);
  const delta = $('[data-fx-delta]', root);
  const extra = $('[data-fx-extra]', root);
  const mood = $('[data-fx-mood]', root);
  const moodText = $('[data-fx-mood-text]', root);
  if (!input) return;

  const debt = 1_000_000_000;
  const baseCost = localCostOfForeignDebt(debt, ILLUSTRATIVE_RATE, 0);

  const update = (): void => {
    const pct = Number(input.value);
    const now = localCostOfForeignDebt(debt, ILLUSTRATIVE_RATE, pct);
    paintRange(input);
    if (out) out.textContent = `${pct}%`;
    if (cost) cost.textContent = `${formatAmdBillions(now, 0)} AMD`;
    if (delta) delta.textContent = `(+${formatAmdBillions(now - baseCost, 0)} AMD)`;
    extra?.style.setProperty('--fx', String(pct / 100));
    const current = MOODS.find((m) => pct <= m.max) ?? MOODS[0];
    if (mood) mood.dataset.mood = current.key;
    if (moodText) moodText.textContent = current.text;
  };

  input.addEventListener('input', update);
  update();
}

/* ---------- Ten-year repayment plan ---------- */

const START_YEAR = 2026;
const YEARS = 10;
const VIEW = { w: 640, h: 280, left: 44, right: 12, top: 34, bottom: 34 } as const;

export function initPlan(): void {
  const root = $('[data-plan]');
  if (!root) return;
  const svg = $<SVGSVGElement>('[data-plan-svg]', root);
  const input = $<HTMLInputElement>('[data-plan-input]', root);
  const out = $('[data-plan-out]', root);
  const summary = $('[data-plan-summary]', root);
  if (!svg || !input || !summary) return;

  const start = figures.internationalDebt2025BillionsUsd * 1e9;
  const goal = start * (1 - figures.goalReduction);
  const revenue = figures.revenue2027BillionsUsd * 1e9;

  const plotW = VIEW.w - VIEW.left - VIEW.right;
  const plotH = VIEW.h - VIEW.top - VIEW.bottom;
  const baseY = VIEW.top + plotH;
  const slot = plotW / (YEARS + 1);
  const barW = Math.min(36, slot * 0.66);
  const y = (value: number): number => baseY - (value / start) * plotH;

  svg.setAttribute('viewBox', `0 0 ${VIEW.w} ${VIEW.h}`);
  svg.append(
    s(
      'defs',
      {},
      s(
        'pattern',
        { id: 'plan-hatch', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
        s('line', { x1: 0, y1: 0, x2: 0, y2: 6, class: 'plan__hatch-line' }),
      ),
    ),
    s('path', { d: `M${VIEW.left} ${baseY}H${VIEW.w - VIEW.right}`, class: 'plan__axis', stroke: 'currentColor', 'stroke-opacity': 0.3 }),
  );

  const bars = Array.from({ length: YEARS + 1 }, (_, i) => {
    const cx = VIEW.left + slot * i + slot / 2;
    const isKey = i === 0 || i === YEARS;
    const paid = s('rect', { x: cx - barW / 2, width: barW, class: 'plan__bar-paid' });
    const owed = s('rect', { x: cx - barW / 2, width: barW, class: 'plan__bar-owed' });
    const val = s('text', { x: cx, class: `plan__val${isKey ? ' is-key' : ''}` });
    const year = s(
      'text',
      { x: cx, y: baseY + 20, class: `plan__year mono${i % 2 === 0 ? ' is-key' : ''}` },
      i === 0 ? '2025' : String(START_YEAR + i),
    );
    svg.append(paid, owed, val, year);
    return { paid, owed, val };
  });

  const goalY = y(goal);
  svg.append(
    s('path', { d: `M${VIEW.left - 6} ${goalY}H${VIEW.w - VIEW.right}`, class: 'plan__goal' }),
    s('text', { x: VIEW.left - 8, y: goalY + 4, class: 'plan__goal-label mono', 'text-anchor': 'end' }, '−50%'),
  );

  const update = (): void => {
    // The slider works in millions of dollars.
    const annual = Number(input.value) * 1e6;
    const plan = repaymentPlan(start, annual, START_YEAR + 1, YEARS);
    const values = [start, ...plan.map((p) => p.remaining)];
    paintRange(input);
    if (out) out.textContent = formatUsd(annual, 0);

    values.forEach((value, i) => {
      const bar = bars[i];
      if (!bar) return;
      const top = y(value);
      bar.owed.setAttribute('y', String(top));
      bar.owed.setAttribute('height', String(baseY - top));
      bar.owed.classList.toggle('is-goal', value <= goal + 1);
      bar.paid.setAttribute('y', String(VIEW.top));
      bar.paid.setAttribute('height', String(Math.max(0, top - VIEW.top)));
      bar.val.setAttribute('y', String(top - 6));
      bar.val.textContent = (value / 1e9).toFixed(1);
    });

    const years = yearsToReach(start, goal, annual);
    const share = formatPercent(annual / revenue);
    const goalYear = START_YEAR + years;
    const target = figures.goalYear;
    summary.replaceChildren();
    const strong = document.createElement('strong');
    strong.textContent = `${formatUsd(annual, 0)} a year`;
    let tail: string;
    if (goalYear === target) tail = `halves the debt by ${goalYear} — right on target.`;
    else if (goalYear < target) tail = `halves the debt by ${goalYear}, ${target - goalYear} year${target - goalYear === 1 ? '' : 's'} early.`;
    else tail = `halves it only by ${goalYear}, ${goalYear - target} year${goalYear - target === 1 ? '' : 's'} late.`;
    summary.append(strong, ` (≈ ${share} of $10B revenue) ${tail}`);
  };

  input.addEventListener('input', update);
  update();
}
