#!/usr/bin/env node
/**
 * Technical Artist Pipeline (/tools/chroma-cutout.mjs):
 * Soft-ramp Color-Difference Chroma Key + Green/Magenta Despill + Auto-Trim + Anchor + WebP Budget Encoder.
 *
 * Commands:
 *   node tools/chroma-cutout.mjs --in raw.png --out public/assets/img/heroine/s1/pose.webp [--manifest-id s1_hoodie_desk_shy]
 *   node tools/chroma-cutout.mjs --demo   (Runs Phase 0.5 PoC A on synthetic sheer/hosiery test sprite)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = path.join(ROOT, 'public', 'assets', 'asset_manifest.json');

/**
 * Pure RGBA buffer chroma-key + spill suppression + bounding-box detector.
 */
export function keyAndDespillRgba(
  srcRgba,
  width,
  height,
  {
    chroma = 'green', // 'green' (#00FF00) | 'magenta' (#FF00FF)
    lowThreshold = 0.07,
    highThreshold = 0.56,
  } = {}
) {
  const out = new Uint8Array(srcRgba.length);
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const r = srcRgba[i] / 255;
      const g = srcRgba[i + 1] / 255;
      const b = srcRgba[i + 2] / 255;
      const srcA = srcRgba[i + 3] / 255;

      let keySignal;
      if (chroma === 'magenta') {
        keySignal = Math.min(r, b) - g;
      } else {
        keySignal = g - Math.max(r, b);
      }

      const matteBg = Math.max(
        0,
        Math.min(1, (keySignal - lowThreshold) / (highThreshold - lowThreshold))
      );
      const alpha = srcA * (1 - matteBg);

      if (alpha <= 0.012) {
        out[i] = 0;
        out[i + 1] = 0;
        out[i + 2] = 0;
        out[i + 3] = 0;
        continue;
      }

      let fgR = r;
      let fgG = g;
      let fgB = b;

      if (chroma === 'magenta') {
        if (alpha < 0.995) {
          const inv = Math.max(0.08, alpha);
          fgR = Math.max(0, Math.min(1, (r - (1 - alpha) * 1.0) / inv));
          fgG = Math.max(0, Math.min(1, g / inv));
          fgB = Math.max(0, Math.min(1, (b - (1 - alpha) * 1.0) / inv));
        }
        const cap = g + 0.04;
        if (fgR > cap && fgB > cap) {
          fgR = cap;
          fgB = cap;
        }
      } else {
        // Unmix #00FF00 background contribution on semi-transparent edges (chiffon, hair AA)
        if (alpha < 0.995) {
          const inv = Math.max(0.08, alpha);
          fgR = Math.max(0, Math.min(1, r / inv));
          fgB = Math.max(0, Math.min(1, b / inv));
          fgG = Math.max(0, Math.min(1, (g - (1 - alpha) * 1.0) / inv));
        }
        // Despill residual green fringe while preserving warm/violet tint ratios
        const maxRB = Math.max(fgR, fgB);
        const minRB = Math.min(fgR, fgB);
        const neutralCap = minRB + (maxRB - minRB) * 0.45 + 0.01;
        if (fgG > neutralCap) {
          const spill = fgG - neutralCap;
          fgG = neutralCap;
          fgR = Math.min(1, fgR + spill * 0.25);
          fgB = Math.min(1, fgB + spill * 0.25);
        }
      }

      const aByte = Math.round(alpha * 255);
      out[i] = Math.round(fgR * 255);
      out[i + 1] = Math.round(fgG * 255);
      out[i + 2] = Math.round(fgB * 255);
      out[i + 3] = aByte;

      if (aByte > 6) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  const hasContent = maxX >= minX && maxY >= minY;
  return {
    rgba: out,
    bounds: hasContent
      ? { minX, minY, maxX, maxY }
      : { minX: 0, minY: 0, maxX: width - 1, maxY: height - 1 },
  };
}

export async function processChromaSprite({
  inputPath,
  outputPath,
  chroma = 'green',
  padding = 6,
  maxBytes = 256_000,
  manifestId = null,
}) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { rgba, bounds } = keyAndDespillRgba(data, info.width, info.height, { chroma });

  const left = Math.max(0, bounds.minX - padding);
  const top = Math.max(0, bounds.minY - padding);
  const right = Math.min(info.width - 1, bounds.maxX + padding);
  const bottom = Math.min(info.height - 1, bounds.maxY + padding);
  const cropW = right - left + 1;
  const cropH = bottom - top + 1;

  const croppedRaw = await sharp(Buffer.from(rgba), {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .extract({ left, top, width: cropW, height: cropH })
    .raw()
    .toBuffer();

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  let quality = 86;
  let webpBuffer = null;
  while (quality >= 60) {
    webpBuffer = await sharp(croppedRaw, {
      raw: { width: cropW, height: cropH, channels: 4 },
    })
      .webp({ quality, alphaQuality: 92, effort: 5 })
      .toBuffer();

    if (webpBuffer.length <= maxBytes) break;
    quality -= 6;
  }

  fs.writeFileSync(outputPath, webpBuffer);

  const anchor = {
    x: Number((((bounds.minX + bounds.maxX) / 2 - left) / cropW).toFixed(4)),
    y: Number(((bounds.maxY - top) / cropH).toFixed(4)),
  };

  if (manifestId && fs.existsSync(MANIFEST_PATH)) {
    const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    const entry = manifest.assets.find((a) => a.id === manifestId);
    if (entry) {
      entry.status = 'generated';
      entry.anchor = anchor;
      manifest.updatedAt = new Date().toISOString();
      fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
    }
  }

  return {
    inputWidth: info.width,
    inputHeight: info.height,
    width: cropW,
    height: cropH,
    bytes: webpBuffer.length,
    kb: Number((webpBuffer.length / 1024).toFixed(2)),
    qualityUsed: quality,
    anchor,
    croppedRgba: croppedRaw,
  };
}

async function runSyntheticDemo() {
  const demoDir = path.join(ROOT, 'prototypes', 'poc-a-chroma');
  fs.mkdirSync(demoDir, { recursive: true });

  const W = 420;
  const H = 560;

  // Synthetic test image on #00FF00 containing:
  // 1) Crisp dark-plum cel lineart + fair warm adult skin
  // 2) 20D sheer espresso-plum thigh-high stocking with warm shin bleed + lace skindentation
  // 3) Semi-sheer 48%-alpha smoky-violet chiffon drape directly over #00FF00 chroma green!
  // 4) Deliberate green-spilled silver-lavender hair lock
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <defs>
        <linearGradient id="stocking20d" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1A111B"/>
          <stop offset="28%" stop-color="#4B3342"/>
          <stop offset="52%" stop-color="#A8797D"/>
          <stop offset="76%" stop-color="#4B3342"/>
          <stop offset="100%" stop-color="#1A111B"/>
        </linearGradient>
        <linearGradient id="hairSpill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#dfd3f5"/>
          <stop offset="82%" stop-color="#c9b8eb"/>
          <stop offset="100%" stop-color="#76df78"/>
        </linearGradient>
      </defs>

      <!-- Pure #00FF00 Chroma Green Background -->
      <rect width="${W}" height="${H}" fill="#00FF00"/>

      <!-- Semi-transparent 48% smoky-violet chiffon sleeve/drape over green screen -->
      <path d="M95,120 Q52,245 74,380 Q125,402 162,365 L155,140 Z"
            fill="rgba(108, 62, 132, 0.52)" stroke="rgba(48, 24, 66, 0.72)" stroke-width="3"/>

      <!-- Hair lock with deliberate edge green chroma spill -->
      <path d="M250,70 Q318,140 302,275 Q275,255 262,185 Z"
            fill="url(#hairSpill)" stroke="#2b193d" stroke-width="3"/>

      <!-- Upper Thigh (Warm Fair Adult Skin + Subtle Skindentation Cushion) -->
      <path d="M152,95 L268,95 Q276,168 265,212 L155,212 Q144,168 152,95 Z"
            fill="#FFE2D4" stroke="#2A1638" stroke-width="4"/>

      <!-- Stay-up Lace Top Band (Inward 2px pinch + shadow) -->
      <rect x="155" y="210" width="110" height="22" rx="4" fill="#231429" stroke="#160B1C" stroke-width="3"/>
      <line x1="157" y1="234" x2="263" y2="234" stroke="rgba(90,35,60,0.45)" stroke-width="4"/>

      <!-- 20D Sheer Espresso-Black Stocking Lower Leg (Grazing dark edges + warm center skin bleed) -->
      <path d="M157,232 Q150,340 168,468 Q210,492 252,468 Q270,340 263,232 Z"
            fill="url(#stocking20d)" stroke="#190E20" stroke-width="4"/>

      <!-- Vertical Anisotropic Nylon Ribbon Highlight -->
      <path d="M212,248 Q208,350 212,448" stroke="rgba(232, 204, 224, 0.55)" stroke-width="7" stroke-linecap="round" fill="none"/>
    </svg>
  `;

  const rawPath = path.join(demoDir, 'synthetic_raw_green.png');
  const outWebpPath = path.join(demoDir, 'cutout_trimmed.webp');
  const sheetPath = path.join(demoDir, 'poc_a_comparison_sheet.png');

  await sharp(Buffer.from(svg)).png().toFile(rawPath);

  const stats = await processChromaSprite({
    inputPath: rawPath,
    outputPath: outWebpPath,
    chroma: 'green',
  });

  // Build Alpha-Mask Visualization + Checkerboard Composite for Studio Dailies Proof
  const alphaGrey = Buffer.alloc(stats.width * stats.height * 3);
  for (let i = 0, j = 0; i < stats.croppedRgba.length; i += 4, j += 3) {
    const a = stats.croppedRgba[i + 3];
    alphaGrey[j] = a;
    alphaGrey[j + 1] = a;
    alphaGrey[j + 2] = a;
  }

  const padLeft = Math.round((W - stats.width) / 2);
  const padTop = Math.round((H - stats.height) / 2);

  const alphaPanel = await sharp(alphaGrey, {
    raw: { width: stats.width, height: stats.height, channels: 3 },
  })
    .extend({
      top: padTop,
      bottom: H - stats.height - padTop,
      left: padLeft,
      right: W - stats.width - padLeft,
      background: '#000000',
    })
    .png()
    .toBuffer();

  // Dark neon checkerboard panel to prove zero green fringe AND preserved 52% chiffon translucency
  const checkerSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <defs>
        <pattern id="chk" width="32" height="32" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#1d1233"/>
          <rect x="16" width="16" height="16" fill="#2e1d4f"/>
          <rect y="16" width="16" height="16" fill="#2e1d4f"/>
          <rect x="16" y="16" width="16" height="16" fill="#1d1233"/>
        </pattern>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#chk)"/>
      <line x1="0" y1="260" x2="${W}" y2="260" stroke="#ff5cc8" stroke-width="3" stroke-opacity="0.65"/>
    </svg>
  `;

  const cutoutPng = await sharp(outWebpPath).png().toBuffer();
  const compositePanel = await sharp(Buffer.from(checkerSvg))
    .composite([{ input: cutoutPng, left: padLeft, top: padTop }])
    .png()
    .toBuffer();

  const headerSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W * 3}" height="48">
      <rect width="${W * 3}" height="48" fill="#120921"/>
      <text x="${W * 0.5}" y="30" fill="#7ef9ff" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">
        1. Raw #00FF00 + Sheer Chiffon + Spill
      </text>
      <text x="${W * 1.5}" y="30" fill="#ffd166" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">
        2. Soft Alpha Matte (Chiffon = Grey)
      </text>
      <text x="${W * 2.5}" y="30" fill="#ff7ad9" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">
        3. Despilled WebP (${stats.kb} KB) Cutout
      </text>
    </svg>
  `;

  await sharp({
    create: {
      width: W * 3,
      height: H + 48,
      channels: 4,
      background: '#120921',
    },
  })
    .composite([
      { input: Buffer.from(headerSvg), left: 0, top: 0 },
      { input: rawPath, left: 0, top: 48 },
      { input: alphaPanel, left: W, top: 48 },
      { input: compositePanel, left: W * 2, top: 48 },
    ])
    .png()
    .toFile(sheetPath);

  console.log(
    JSON.stringify(
      {
        demo: 'poc-a-chroma',
        rawPath: path.relative(ROOT, rawPath),
        outWebpPath: path.relative(ROOT, outWebpPath),
        comparisonSheet: path.relative(ROOT, sheetPath),
        trimmedSize: `${stats.width}x${stats.height}`,
        webpKB: stats.kb,
        budgetPass: stats.bytes <= 256_000,
        anchor: stats.anchor,
      },
      null,
      2
    )
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes('--demo')) {
    await runSyntheticDemo();
    process.exit(0);
  }

  const getArg = (flag, fallback = null) => {
    const idx = args.indexOf(flag);
    return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
  };

  const inArg = getArg('--in');
  const outArg = getArg('--out');
  if (!inArg || !outArg) {
    console.error(
      'Usage: node tools/chroma-cutout.mjs --in <raw.png> --out <out.webp> [--chroma green|magenta] [--manifest-id <id>]\n   or: node tools/chroma-cutout.mjs --demo'
    );
    process.exit(1);
  }

  const res = await processChromaSprite({
    inputPath: path.resolve(ROOT, inArg),
    outputPath: path.resolve(ROOT, outArg),
    chroma: getArg('--chroma', 'green'),
    manifestId: getArg('--manifest-id', null),
  });
  console.log(
    JSON.stringify(
      {
        output: outArg,
        dimensions: `${res.width}x${res.height}`,
        kb: res.kb,
        qualityUsed: res.qualityUsed,
        anchor: res.anchor,
      },
      null,
      2
    )
  );
}
