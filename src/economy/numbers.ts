const STANDARD_SUFFIXES = ['', 'K', 'M', 'B', 'T'];

function alphaSuffix(tierAfterTrillion: number): string {
  // 0 -> aa, 1 -> ab, ..., 25 -> az, 26 -> ba ...
  const first = Math.floor(tierAfterTrillion / 26);
  const second = tierAfterTrillion % 26;
  return String.fromCharCode(97 + (first % 26)) + String.fromCharCode(97 + second);
}

export function formatCompactNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(value);

  if (abs < 1000) {
    if (Number.isInteger(abs)) return `${sign}${abs}`;
    return `${sign}${abs.toFixed(abs < 10 ? 2 : 1).replace(/\.0+$/, '')}`;
  }

  const tier = Math.floor(Math.log10(abs) / 3);
  const scaled = abs / Math.pow(1000, tier);
  const suffix =
    tier < STANDARD_SUFFIXES.length
      ? STANDARD_SUFFIXES[tier]
      : alphaSuffix(tier - STANDARD_SUFFIXES.length);

  return `${sign}${scaled.toFixed(decimals)}${suffix}`;
}

export function formatCurrency(value: number): string {
  if (Math.abs(value) < 1000 && Number.isInteger(value)) {
    return `$${value}`;
  }
  return `$${formatCompactNumber(value)}`;
}

export function calculateUpgradeCost(
  baseCost: number,
  level: number,
  growthFactor = 1.15
): number {
  if (level <= 0) return Math.round(baseCost);
  return Math.round(baseCost * Math.pow(growthFactor, level));
}

export function calculateTapPayout(params: {
  baseTap: number;
  micLevel: number;
  socksLevel: number;
  isPovBoop: boolean;
  footContentEnabled: boolean;
  hypeModeActive: boolean;
}): number {
  const gearBonus = params.micLevel * 1;
  const boopBonus =
    params.isPovBoop && params.footContentEnabled ? 1 + params.socksLevel * 1 : 0;
  const raw = params.baseTap + gearBonus + boopBonus;
  return params.hypeModeActive ? raw * 3 : raw;
}

export function calculatePassivePerSec(subs: number, subValue = 0.5, hypeModeActive = false): number {
  const base = subs * subValue;
  return hypeModeActive ? base * 3 : base;
}
