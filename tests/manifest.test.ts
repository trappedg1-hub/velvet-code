import { describe, expect, it } from 'vitest';
import { resolveManifestAsset } from '../src/core/manifest';
import type { AssetManifest } from '../src/core/types';

const mockManifest: AssetManifest = {
  schemaVersion: 1,
  updatedAt: '2026-12-22T00:00:00Z',
  canonLocked: false,
  budgets: { maxCharacterImageBytes: 256000, maxInitialLoadBytes: 3145728 },
  assets: [
    {
      id: 'todo_pose',
      stage: 1,
      category: 'heroine',
      outfit: 'hoodie',
      pose: 'idle',
      expression: 'shy',
      prompt: 'test',
      status: 'todo',
      filePath: 'assets/img/heroine/s1/hoodie_idle_shy.webp',
      tags: ['stage1'],
    },
    {
      id: 'refused_pose',
      stage: 2,
      category: 'heroine',
      outfit: 'tank',
      pose: 'lean',
      expression: 'flustered',
      prompt: 'refused test',
      status: 'refused',
      filePath: 'assets/img/heroine/s2/tank_lean.webp',
      tags: ['stage2'],
    },
    {
      id: 'approved_pose',
      stage: 1,
      category: 'heroine',
      outfit: 'hoodie',
      pose: 'wave',
      expression: 'smile',
      prompt: 'approved test',
      status: 'approved',
      filePath: 'assets/img/heroine/s1/hoodie_wave_smile.webp',
      tags: ['stage1'],
    },
  ],
};

describe('core/manifest', () => {
  it('falls back to silhouette when manifest is null or entry missing', () => {
    expect(resolveManifestAsset(null, 'any')).toEqual({
      id: 'any',
      ready: false,
      url: null,
      fallback: 'silhouette',
    });
    expect(resolveManifestAsset(mockManifest, 'unknown_id')).toEqual({
      id: 'unknown_id',
      ready: false,
      url: null,
      fallback: 'silhouette',
    });
  });

  it('falls back to silhouette for todo or refused assets', () => {
    expect(resolveManifestAsset(mockManifest, 'todo_pose').fallback).toBe('silhouette');
    expect(resolveManifestAsset(mockManifest, 'refused_pose').fallback).toBe('silhouette');
  });

  it('resolves URL cleanly for approved assets', () => {
    expect(resolveManifestAsset(mockManifest, 'approved_pose', './')).toEqual({
      id: 'approved_pose',
      ready: true,
      url: './assets/img/heroine/s1/hoodie_wave_smile.webp',
      fallback: 'none',
    });
  });
});
