/** Pure formatting helpers (no DOM access) — unit-tested in tests/format.test.ts. */

const pad2 = (n: number): string => String(n).padStart(2, '0');

/** Formats a whole number of seconds as `mm:ss` (uses the absolute value). */
export function formatClock(totalSeconds: number): string {
  const s = Math.floor(Math.abs(totalSeconds));
  return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
}

/** `$750M`, `$14.6B`, `$29.3M` — short dollar figures for charts. */
export function formatUsd(amount: number, digits = 1): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '−' : '';
  if (abs >= 1e9) return `${sign}$${trimZeros((abs / 1e9).toFixed(digits))}B`;
  if (abs >= 1e6) return `${sign}$${trimZeros((abs / 1e6).toFixed(digits))}M`;
  if (abs >= 1e3) return `${sign}$${trimZeros((abs / 1e3).toFixed(digits))}K`;
  return `${sign}$${trimZeros(abs.toFixed(digits))}`;
}

/** Armenian drams in billions: `423.1 bn`. */
export function formatAmdBillions(amd: number, digits = 1): string {
  return `${(amd / 1e9).toFixed(digits)} bn`;
}

/** Armenian drams in trillions: `2.73 tn`. */
export function formatAmdTrillions(amd: number, digits = 2): string {
  return `${(amd / 1e12).toFixed(digits)} tn`;
}

export function formatPercent(fraction: number, digits = 1): string {
  return `${trimZeros((fraction * 100).toFixed(digits))}%`;
}

/** Groups thousands with thin spaces: `750 000 000`. */
export function groupDigits(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/** Splits the time left until `targetMs` into parts; never negative. */
export function countdownParts(targetMs: number, nowMs: number): CountdownParts {
  let left = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  const days = Math.floor(left / 86_400);
  left -= days * 86_400;
  const hours = Math.floor(left / 3_600);
  left -= hours * 3_600;
  const minutes = Math.floor(left / 60);
  return { days, hours, minutes, seconds: left - minutes * 60 };
}

function trimZeros(fixed: string): string {
  return fixed.includes('.') ? fixed.replace(/\.?0+$/, '') : fixed;
}
