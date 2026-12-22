import type { Locale } from '../i18n';

export type CameraMode = 'room' | 'pov';
export type TabId = 'stream' | 'upgrades' | 'wardrobe' | 'story' | 'gallery' | 'settings';
export type AssetStatus = 'todo' | 'generated' | 'approved' | 'refused';

export interface ManifestAssetEntry {
  id: string;
  stage: number;
  category: 'heroine' | 'heroine_pov' | 'foreground' | 'background' | 'ui';
  outfit: string;
  pose: string;
  expression: string;
  prompt: string;
  status: AssetStatus;
  filePath: string;
  tags: string[];
}

export interface AssetManifest {
  schemaVersion: number;
  updatedAt: string;
  canonLocked: boolean;
  budgets: {
    maxCharacterImageBytes: number;
    maxInitialLoadBytes: number;
  };
  assets: ManifestAssetEntry[];
}

export interface ResolvedAsset {
  id: string;
  ready: boolean;
  url: string | null;
  fallback: 'silhouette' | 'none';
}

export interface GameSettings {
  locale: Locale;
  footContent: boolean;
  streamerSafe: boolean;
  reduceMotion: boolean;
}

export interface UpgradeLevels {
  u_duct_mic: number;
  u_desk_lamp: number;
  u_cozy_socks: number;
}

export interface GameState {
  saveVersion: number;
  ageVerified: boolean;
  coins: number;
  lifetimeCoins: number;
  rentGoal: number;
  subs: number;
  viewers: number;
  hype: number;
  hypeModeRemainingSec: number;
  shyness: number;
  thrill: number;
  banRisk: number;
  footAppeal: number;
  cameraMode: CameraMode;
  activeTab: TabId;
  bossKeyActive: boolean;
  upgrades: UpgradeLevels;
  settings: GameSettings;
}
