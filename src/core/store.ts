import {
  calculatePassivePerSec,
  calculateTapPayout,
  calculateUpgradeCost,
} from '../economy/numbers';
import type { CameraMode, GameSettings, GameState, TabId, UpgradeLevels } from './types';

export const SAVE_STORAGE_KEY = 'live_blush_save_v1';
export const AGE_STORAGE_KEY = 'live_blush_age_verified_v1';

export const UPGRADE_BASE_COSTS: Record<keyof UpgradeLevels, number> = {
  u_duct_mic: 15,
  u_desk_lamp: 25,
  u_cozy_socks: 40,
};

export function createInitialState(ageVerified = false): GameState {
  return {
    saveVersion: 1,
    ageVerified,
    coins: 0,
    lifetimeCoins: 0,
    rentGoal: 450,
    subs: 0,
    viewers: 3,
    hype: 0,
    hypeModeRemainingSec: 0,
    shyness: 92,
    thrill: 8,
    banRisk: 4,
    footAppeal: 5,
    cameraMode: 'room',
    activeTab: 'stream',
    bossKeyActive: false,
    upgrades: {
      u_duct_mic: 0,
      u_desk_lamp: 0,
      u_cozy_socks: 0,
    },
    settings: {
      locale: 'en',
      footContent: true,
      streamerSafe: false,
      reduceMotion: false,
    },
  };
}

type Listener = (state: GameState) => void;

export class GameStore {
  private state: GameState;
  private listeners = new Set<Listener>();

  constructor(storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>) {
    this.storage = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    this.state = this.load();
  }

  private storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

  getState(): GameState {
    return this.state;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  private load(): GameState {
    const ageFlag = this.storage?.getItem(AGE_STORAGE_KEY) === 'true';
    const base = createInitialState(ageFlag);
    const raw = this.storage?.getItem(SAVE_STORAGE_KEY);
    if (!raw) return base;

    try {
      const parsed = JSON.parse(raw) as Partial<GameState>;
      if (parsed.saveVersion !== 1) return base;
      return {
        ...base,
        ...parsed,
        ageVerified: ageFlag || Boolean(parsed.ageVerified),
        bossKeyActive: false,
        upgrades: {
          ...base.upgrades,
          ...(parsed.upgrades ?? {}),
        },
        settings: {
          ...base.settings,
          ...(parsed.settings ?? {}),
        },
      };
    } catch {
      return base;
    }
  }

  save(): void {
    if (!this.storage) return;
    try {
      this.storage.setItem(SAVE_STORAGE_KEY, JSON.stringify(this.state));
      if (this.state.ageVerified) {
        this.storage.setItem(AGE_STORAGE_KEY, 'true');
      }
    } catch {
      // Ignore quota errors in restricted environments
    }
  }

  confirmAgeGate(): void {
    this.state = { ...this.state, ageVerified: true };
    this.save();
    this.emit();
  }

  tapStream(isPovBoop = false): { earned: number; hypeTriggered: boolean; isSuperBoop: boolean } {
    const hypeActive = this.state.hypeModeRemainingSec > 0;
    const earned = calculateTapPayout({
      baseTap: 1,
      micLevel: this.state.upgrades.u_duct_mic,
      socksLevel: this.state.upgrades.u_cozy_socks,
      isPovBoop,
      footContentEnabled: this.state.settings.footContent,
      hypeModeActive: hypeActive,
    });

    const isSuperBoop = isPovBoop && (Math.round(this.state.lifetimeCoins + earned) % 11 === 0);
    const finalEarned = isSuperBoop ? earned * 2 : earned;

    let nextHype = Math.min(100, this.state.hype + (hypeActive ? 2 : 7));
    let nextHypeSec = this.state.hypeModeRemainingSec;
    let hypeTriggered = false;

    if (!hypeActive && nextHype >= 100) {
      nextHypeSec = 10;
      hypeTriggered = true;
    }

    const nextViewers = Math.max(
      3,
      3 + this.state.subs * 4 + Math.floor(nextHype / 12)
    );

    const nextShyness = Math.max(60, Number((this.state.shyness - 0.15).toFixed(2)));
    const nextThrill = Math.min(40, Number((100 - nextShyness).toFixed(2)));

    this.state = {
      ...this.state,
      coins: Number((this.state.coins + finalEarned).toFixed(2)),
      lifetimeCoins: Number((this.state.lifetimeCoins + finalEarned).toFixed(2)),
      hype: nextHype,
      hypeModeRemainingSec: nextHypeSec,
      viewers: nextViewers,
      shyness: nextShyness,
      thrill: nextThrill,
    };
    this.emit();
    return { earned: finalEarned, hypeTriggered, isSuperBoop };
  }

  tick(deltaSec: number): void {
    if (deltaSec <= 0 || !this.state.ageVerified || this.state.bossKeyActive) return;

    const hypeActive = this.state.hypeModeRemainingSec > 0;
    const passive = calculatePassivePerSec(this.state.subs, 0.5, hypeActive) * deltaSec;

    let nextHypeSec = Math.max(0, this.state.hypeModeRemainingSec - deltaSec);
    let nextHype = this.state.hype;
    if (hypeActive && nextHypeSec === 0) {
      nextHype = 25;
    } else if (!hypeActive && nextHype > 0) {
      nextHype = Math.max(0, nextHype - deltaSec * 3.5);
    }

    if (
      passive === 0 &&
      nextHype === this.state.hype &&
      nextHypeSec === this.state.hypeModeRemainingSec
    ) {
      return;
    }

    this.state = {
      ...this.state,
      coins: Number((this.state.coins + passive).toFixed(2)),
      lifetimeCoins: Number((this.state.lifetimeCoins + passive).toFixed(2)),
      hype: Number(nextHype.toFixed(2)),
      hypeModeRemainingSec: Number(nextHypeSec.toFixed(2)),
    };
    this.emit();
  }

  buyUpgrade(key: keyof UpgradeLevels): boolean {
    const level = this.state.upgrades[key];
    const cost = calculateUpgradeCost(UPGRADE_BASE_COSTS[key], level);
    if (this.state.coins < cost) return false;

    const nextUpgrades = { ...this.state.upgrades, [key]: level + 1 };
    const nextSubs = key === 'u_desk_lamp' ? this.state.subs + 1 : this.state.subs;
    const nextFootAppeal =
      key === 'u_cozy_socks' ? this.state.footAppeal + 5 : this.state.footAppeal;

    this.state = {
      ...this.state,
      coins: Number((this.state.coins - cost).toFixed(2)),
      subs: nextSubs,
      viewers: Math.max(this.state.viewers, 3 + nextSubs * 4),
      footAppeal: nextFootAppeal,
      upgrades: nextUpgrades,
    };
    this.save();
    this.emit();
    return true;
  }

  setCameraMode(mode: CameraMode): void {
    this.state = { ...this.state, cameraMode: mode };
    this.emit();
  }

  setActiveTab(tab: TabId): void {
    this.state = { ...this.state, activeTab: tab };
    this.emit();
  }

  toggleBossKey(force?: boolean): void {
    const next = force !== undefined ? force : !this.state.bossKeyActive;
    this.state = { ...this.state, bossKeyActive: next };
    this.emit();
  }

  updateSettings(patch: Partial<GameSettings>): void {
    this.state = {
      ...this.state,
      settings: {
        ...this.state.settings,
        ...patch,
      },
    };
    this.save();
    this.emit();
  }

  resetDemoSave(): void {
    const currentLocale = this.state.settings.locale;
    this.storage?.removeItem(SAVE_STORAGE_KEY);
    const fresh = createInitialState(this.state.ageVerified);
    fresh.settings.locale = currentLocale;
    this.state = fresh;
    this.save();
    this.emit();
  }
}
