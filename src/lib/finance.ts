/** Pure arithmetic behind the interactive charts — unit-tested in tests/finance.test.ts. */

/** One year of simple interest on `principal` at `ratePercent`. */
export function annualInterest(principal: number, ratePercent: number): number {
  return (principal * ratePercent) / 100;
}

export interface PlanYear {
  year: number;
  /** Debt left at the end of `year`. */
  remaining: number;
  /** Amount repaid during `year`. */
  repaid: number;
}

/**
 * Straight-line repayment: `annual` is retired every year starting in
 * `startYear` for `years` years, never going below zero.
 */
export function repaymentPlan(start: number, annual: number, startYear: number, years: number): PlanYear[] {
  const plan: PlanYear[] = [];
  let remaining = start;
  for (let i = 0; i < years; i += 1) {
    const repaid = Math.min(annual, remaining);
    remaining -= repaid;
    plan.push({ year: startYear + i, remaining, repaid });
  }
  return plan;
}

/** Whole years needed to bring `start` down to `goal` repaying `annual` a year. */
export function yearsToReach(start: number, goal: number, annual: number): number {
  if (start <= goal) return 0;
  if (annual <= 0) return Number.POSITIVE_INFINITY;
  return Math.ceil((start - goal) / annual - 1e-9);
}

/**
 * Cost of a foreign-currency debt in local currency when the dollar becomes
 * `dollarRisePercent` more expensive than `baseRate` (drams per dollar).
 */
export function localCostOfForeignDebt(debtUsd: number, baseRate: number, dollarRisePercent: number): number {
  return debtUsd * baseRate * (1 + dollarRisePercent / 100);
}

export interface Budgeted {
  seconds: number;
}

/**
 * Index of the section the speaker *should* be on after `elapsed` seconds,
 * given each section's time budget. Sections without a budget are skipped.
 */
export function expectedSectionIndex(elapsed: number, sections: readonly Budgeted[]): number {
  let cumulative = 0;
  let lastTimed = 0;
  for (let i = 0; i < sections.length; i += 1) {
    const budget = sections[i]?.seconds ?? 0;
    if (budget <= 0) continue;
    lastTimed = i;
    cumulative += budget;
    if (elapsed < cumulative) return i;
  }
  return lastTimed;
}

/** Start time (seconds into the speech) of each section. */
export function sectionStartTimes(sections: readonly Budgeted[]): number[] {
  let cumulative = 0;
  return sections.map((s) => {
    const start = cumulative;
    cumulative += s.seconds;
    return start;
  });
}
