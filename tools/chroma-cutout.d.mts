export function keyAndDespillRgba(
  srcRgba: Uint8Array | Buffer,
  width: number,
  height: number,
  options?: {
    chroma?: 'green' | 'magenta';
    lowThreshold?: number;
    highThreshold?: number;
  }
): {
  rgba: Uint8Array;
  bounds: { minX: number; minY: number; maxX: number; maxY: number };
};
