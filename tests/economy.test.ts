import { describe, expect, it } from 'vitest';
import {
  calculatePassivePerSec,
  calculateTapPayout,
  calculateUpgradeCost,
  formatCompactNumber,
  formatCurrency,
} from '../src/economy/numbers';

describe('economy/numbers', () => {
  it('formats small, standard, and aa/ab numbers cleanly', () => {
    expect(formatCompactNumber(0)).toBe('0');
    expect(formatCompactNumber(42)).toBe('42');
    expect(formatCompactNumber(1500)).toBe('1.50K');
    expect(formatCompactNumber(2_400_000)).toBe('2.40M');
    expect(formatCompactNumber(1e15)).toBe('1.00aa');
    expect(formatCompactNumber(1e18)).toBe('1.00ab');
    expect(formatCurrency(450)).toBe('$450');
    expect(formatCurrency(12_500)).toBe('$12.50K');
  });

  it('computes exponential upgrade cost base * 1.15^level', () => {
    expect(calculateUpgradeCost(15, 0)).toBe(15);
    expect(calculateUpgradeCost(100, 1)).toBe(115);
    expect(calculateUpgradeCost(100, 2)).toBe(132);
  });

  it('computes tap & POV boop payouts respecting footContent and Hype x3', () => {
    expect(
      calculateTapPayout({
        baseTap: 1,
        micLevel: 2,
        socksLevel: 1,
        isPovBoop: false,
        footContentEnabled: true,
        hypeModeActive: false,
      })
    ).toBe(3);

    // POV boop with footContent ON adds +1 + socksLevel
    expect(
      calculateTapPayout({
        baseTap: 1,
        micLevel: 2,
        socksLevel: 2,
        isPovBoop: true,
        footContentEnabled: true,
        hypeModeActive: false,
      })
    ).toBe(6);

    // POV boop with footContent OFF omits foot bonus
    expect(
      calculateTapPayout({
        baseTap: 1,
        micLevel: 2,
        socksLevel: 2,
        isPovBoop: true,
        footContentEnabled: false,
        hypeModeActive: true,
      })
    ).toBe(9);
  });

  it('computes passive subscriber income', () => {
    expect(calculatePassivePerSec(4, 0.5, false)).toBe(2);
    expect(calculatePassivePerSec(4, 0.5, true)).toBe(6);
  });
});
