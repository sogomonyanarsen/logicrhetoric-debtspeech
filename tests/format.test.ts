import { describe, expect, it } from 'vitest';
import {
  countdownParts,
  formatAmdBillions,
  formatAmdTrillions,
  formatClock,
  formatPercent,
  formatUsd,
  groupDigits,
} from '../src/lib/format';

describe('formatClock', () => {
  it('pads minutes and seconds', () => {
    expect(formatClock(300)).toBe('05:00');
    expect(formatClock(65)).toBe('01:05');
    expect(formatClock(0)).toBe('00:00');
  });
  it('drops fractions and uses the absolute value', () => {
    expect(formatClock(59.9)).toBe('00:59');
    expect(formatClock(-12)).toBe('00:12');
  });
});

describe('formatUsd', () => {
  it('uses B / M suffixes and trims zeros', () => {
    expect(formatUsd(750_000_000)).toBe('$750M');
    expect(formatUsd(14_600_000_000)).toBe('$14.6B');
    expect(formatUsd(29_250_000)).toBe('$29.3M');
    expect(formatUsd(7_000_000_000)).toBe('$7B');
  });
  it('handles negatives', () => {
    expect(formatUsd(-24_000_000)).toBe('−$24M');
  });
});

describe('other formatters', () => {
  it('formats drams', () => {
    expect(formatAmdBillions(423_124_000_000)).toBe('423.1 bn');
    expect(formatAmdTrillions(2_730_000_000_000)).toBe('2.73 tn');
  });
  it('formats percents', () => {
    expect(formatPercent(0.035)).toBe('3.5%');
    expect(formatPercent(0.5)).toBe('50%');
  });
  it('groups digits with thin spaces', () => {
    expect(groupDigits(750_000_000)).toBe('750 000 000');
  });
});

describe('countdownParts', () => {
  it('splits a duration into parts', () => {
    const now = Date.UTC(2035, 2, 10, 22, 58, 30);
    const target = Date.UTC(2035, 2, 12);
    expect(countdownParts(target, now)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 30 });
  });
  it('never goes negative', () => {
    expect(countdownParts(0, 1_000_000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
});
