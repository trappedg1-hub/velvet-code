import { describe, expect, it } from 'vitest';
import { keyAndDespillRgba } from '../tools/chroma-cutout.mjs';

describe('tools/chroma-cutout', () => {
  it('removes pure #00FF00 chroma, keeps opaque skin, and unmixes semi-sheer violet chiffon', () => {
    // 3x1 pixels: [0] pure green, [1] warm peach skin, [2] 50% violet over #00FF00
    const src = new Uint8Array([
      0, 255, 0, 255,
      255, 226, 212, 255,
      54, 158, 66, 255,
    ]);

    const { rgba, bounds } = keyAndDespillRgba(src, 3, 1, { chroma: 'green' });

    // Pixel 0: fully transparent
    expect(rgba[3]).toBe(0);

    // Pixel 1: opaque warm skin untouched
    expect(rgba[7]).toBe(255);
    expect(rgba[4]).toBeGreaterThan(240);

    // Pixel 2: semi-transparent alpha AND green channel despilled so violet dominates
    expect(rgba[11]).toBeGreaterThan(40);
    expect(rgba[11]).toBeLessThan(230);
    expect(rgba[9]).toBeLessThanOrEqual(Math.max(rgba[8], rgba[10]) + 6);

    expect(bounds.minX).toBe(1);
    expect(bounds.maxX).toBe(2);
  });

  it('supports alternate #FF00FF magenta chroma mode for green outfits', () => {
    const src = new Uint8Array([
      255, 0, 255, 255,
      80, 200, 110, 255,
    ]);
    const { rgba } = keyAndDespillRgba(src, 2, 1, { chroma: 'magenta' });
    expect(rgba[3]).toBe(0);
    expect(rgba[7]).toBe(255);
  });
});
