import type { AssetManifest, ManifestAssetEntry, ResolvedAsset } from './types';

export function resolveManifestAsset(
  manifest: AssetManifest | null,
  assetId: string,
  baseUrl = './'
): ResolvedAsset {
  if (!manifest || !Array.isArray(manifest.assets)) {
    return { id: assetId, ready: false, url: null, fallback: 'silhouette' };
  }

  const entry: ManifestAssetEntry | undefined = manifest.assets.find((a) => a.id === assetId);
  if (!entry) {
    return { id: assetId, ready: false, url: null, fallback: 'silhouette' };
  }

  if (entry.status !== 'approved' && entry.status !== 'generated') {
    return { id: assetId, ready: false, url: null, fallback: 'silhouette' };
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanRel = entry.filePath.replace(/^\/+/, '');
  return {
    id: assetId,
    ready: true,
    url: `${normalizedBase}${cleanRel}`,
    fallback: 'none',
  };
}

export async function fetchAssetManifest(baseUrl = './'): Promise<AssetManifest | null> {
  try {
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    const res = await fetch(`${normalizedBase}assets/asset_manifest.json`);
    if (!res.ok) return null;
    return (await res.json()) as AssetManifest;
  } catch {
    return null;
  }
}
