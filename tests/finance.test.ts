import { describe, expect, it } from 'vitest';
import {
  annualInterest,
  expectedSectionIndex,
  localCostOfForeignDebt,
  repaymentPlan,
  sectionStartTimes,
  yearsToReach,
} from '../src/lib/finance';
import { devices, figures, sections, SPEECH_SECONDS } from '../src/data/speech';

describe('speech data', () => {
  it('timed sections add up to exactly five minutes', () => {
    expect(sections.reduce((sum, s) => sum + s.seconds, 0)).toBe(SPEECH_SECONDS);
  });
  it('halving $7B over ten years is $350M a year (the speech’s figure)', () => {
    const half = figures.internationalDebt2025BillionsUsd * 1e9 * figures.goalReduction;
    expect(half / 10).toBe(figures.annualRepaymentUsd);
  });
  it('$350M is 3.5% of $10B revenue', () => {
    expect(figures.annualRepaymentUsd / (figures.revenue2027BillionsUsd * 1e9)).toBeCloseTo(0.035);
  });
  it('every device points at an existing section and has a unique id', () => {
    const ids = new Set(sections.map((s) => s.id));
    expect(devices.every((d) => ids.has(d.section))).toBe(true);
    expect(new Set(devices.map((d) => d.id)).size).toBe(devices.length);
  });
});

describe('annualInterest', () => {
  it('computes one year of interest', () => {
    expect(annualInterest(750_000_000, 3.9)).toBeCloseTo(29_250_000);
    expect(annualInterest(750_000_000, 7.1)).toBeCloseTo(53_250_000);
  });
});

describe('repaymentPlan', () => {
  it('retires a fixed amount each year', () => {
    const plan = repaymentPlan(7e9, 350e6, 2027, 10);
    expect(plan).toHaveLength(10);
    expect(plan[0]).toEqual({ year: 2027, remaining: 6.65e9, repaid: 350e6 });
    expect(plan.at(-1)?.remaining).toBeCloseTo(3.5e9);
    expect(plan.at(-1)?.year).toBe(2036);
  });
  it('never goes below zero', () => {
    const plan = repaymentPlan(1e9, 400e6, 2027, 5);
    expect(plan.map((p) => p.remaining)).toEqual([6e8, 2e8, 0, 0, 0]);
    expect(plan[2]?.repaid).toBe(2e8);
  });
});

describe('yearsToReach', () => {
  it('counts whole years', () => {
    expect(yearsToReach(7e9, 3.5e9, 350e6)).toBe(10);
    expect(yearsToReach(7e9, 3.5e9, 300e6)).toBe(12);
    expect(yearsToReach(3e9, 3.5e9, 1)).toBe(0);
    expect(yearsToReach(7e9, 3.5e9, 0)).toBe(Number.POSITIVE_INFINITY);
  });
});

describe('localCostOfForeignDebt', () => {
  it('scales linearly with the dollar’s rise', () => {
    expect(localCostOfForeignDebt(1e9, 400, 0)).toBe(4e11);
    expect(localCostOfForeignDebt(1e9, 400, 25)).toBe(5e11);
  });
});

describe('pacing', () => {
  const timed = [{ seconds: 10 }, { seconds: 20 }, { seconds: 0 }, { seconds: 30 }];
  it('finds the section the speaker should be on', () => {
    expect(expectedSectionIndex(0, timed)).toBe(0);
    expect(expectedSectionIndex(9.9, timed)).toBe(0);
    expect(expectedSectionIndex(10, timed)).toBe(1);
    expect(expectedSectionIndex(30, timed)).toBe(3);
    expect(expectedSectionIndex(999, timed)).toBe(3);
  });
  it('lists start times', () => {
    expect(sectionStartTimes(timed)).toEqual([0, 10, 30, 30]);
  });
});
