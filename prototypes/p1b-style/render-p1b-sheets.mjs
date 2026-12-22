/**
 * Phase 1B — Style Direction contact sheet + 480p Webcam POV proof.
 *
 * Runs the production chroma pipeline (`tools/chroma-cutout.mjs`) on the three
 * Reina style-direction candidates, then composites the trimmed sprites onto a
 * dark studio card layout with the Webcam POV test panel on the right.
 *
 * Outputs:
 *  - prototypes/p1b-style/{style_a,style_b,style_c}_cutout.webp
 *  - prototypes/p1b-style/p1b_style_and_pov_sheet.png
 *  - assets_source/derived/p1b/style_test_webcam_pov_480p.png
 *
 * Standalone tooling only — never imported by the game bundle.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { processChromaSprite } from '../../tools/chroma-cutout.mjs';

const RAW = 'assets_source/raw/p1b';
const OUT = 'prototypes/p1b-style';
const PAD = 6;

const VARIANTS = [
  { key: 'style_a', file: 'style_a_classic_tv.png', label: 'A. Classic TV Anime Cel' },
  { key: 'style_b', file: 'style_b_webtoon.png', label: 'B. Korean Webtoon / Manhwa' },
  { key: 'style_c', file: 'style_c_painterly_vn.png', label: 'C. Painterly VN Bishoujo' },
];

const CARD_W = 316;
const CARD_H = 470;
const HEADER_H = 34;

function labelSvg(text, width, size = 15, color = '#F3E9FF') {
  return Buffer.from(
    `<svg width="${width}" height="${HEADER_H}" xmlns="http://www.w3.org/2000/svg">
       <text x="12" y="23" font-family="DejaVu Sans, Helvetica, Arial, sans-serif"
             font-size="${size}" font-weight="700" fill="${color}">${text}</text>
     </svg>`,
  );
}

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync('assets_source/derived/p1b', { recursive: true });

/** 1. Production chroma pass on all three style directions. */
const sprites = [];
for (const v of VARIANTS) {
  const res = await processChromaSprite({
    inputPath: path.join(RAW, v.file),
    outputPath: path.join(OUT, `${v.key}_cutout.webp`),
    padding: PAD,
    maxBytes: 250_000,
  });
  sprites.push({ ...v, ...res });
  console.log(
    `${v.key}: ${res.width}x${res.height} ${res.kb} KB (q${res.qualityUsed}) anchor ${res.anchor.x},${res.anchor.y}`,
  );
}

/** 2. 480p Webcam POV proof (in-game 480p quality, 9:16-safe crop). */
const povMeta = await sharp(path.join(RAW, 'style_test_webcam_pov.png')).metadata();
const pov480 = await sharp(path.join(RAW, 'style_test_webcam_pov.png'))
  .resize({ width: 480, kernel: 'lanczos3' })
  .webp({ quality: 78, effort: 5 })
  .toFile('assets_source/derived/p1b/style_test_webcam_pov_480p.webp');
console.log(`pov480: ${pov480.width}x${pov480.height} ${(pov480.size / 1024).toFixed(1)} KB (source ${povMeta.width}x${povMeta.height})`);

/** 3. Contact sheet: three trimmed sprites + the POV panel. */
const POV_W = 420;
const POV_H = 470;
const GAP = 16;
const sheetW = CARD_W * 3 + POV_W + GAP * 4;
const sheetH = CARD_H + HEADER_H + GAP * 2;

const mosaic = sharp({
  create: {
    width: sheetW,
    height: sheetH,
    channels: 4,
    background: { r: 18, g: 12, b: 26, alpha: 1 },
  },
});

const layers = [];

for (let i = 0; i < sprites.length; i += 1) {
  const s = sprites[i];
  const x = GAP + i * (CARD_W + GAP);
  const y = GAP + HEADER_H;

  // Rounded card background with a soft violet gradient.
  const cardSvg = Buffer.from(
    `<svg width="${CARD_W}" height="${CARD_H}" xmlns="http://www.w3.org/2000/svg">
       <defs>
         <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
           <stop offset="0%" stop-color="#2A1B3D"/>
           <stop offset="100%" stop-color="#120C1A"/>
         </linearGradient>
       </defs>
       <rect x="0" y="0" width="${CARD_W}" height="${CARD_H}" rx="14" fill="url(#g)"/>
     </svg>`,
  );

  const spriteBuf = await sharp(path.join(OUT, `${s.key}_cutout.webp`))
    .resize({ height: CARD_H - 24, fit: 'inside', kernel: 'lanczos3' })
    .png()
    .toBuffer();

  layers.push({ input: cardSvg, left: x, top: y });
  layers.push({
    input: spriteBuf,
    left: x + Math.round((CARD_W - s.width) / 2),
    top: y + 12,
    blend: 'over',
  });
  layers.push({ input: labelSvg(s.label, CARD_W), left: x, top: GAP });
}

// POV panel
const povX = GAP * 2 + CARD_W * 3 + GAP;
const povY = GAP;
const povPanel = await sharp(path.join(RAW, 'style_test_webcam_pov.png'))
  .resize({ width: POV_W, height: POV_H, fit: 'cover', position: 'top' })
  .toBuffer();

layers.push({ input: labelSvg('POV Test · 480p Webcam (24 fps grain)', POV_W, 14, '#8BE9FD'), left: povX, top: povY });
layers.push({ input: povPanel, left: povX, top: povY + HEADER_H });

const sheetPath = path.join(OUT, 'p1b_style_and_pov_sheet.png');
await mosaic.composite(layers).png({ compressionLevel: 9 }).toFile(sheetPath);

const sheetStat = fs.statSync(sheetPath);
console.log(JSON.stringify({
  sheet: sheetPath,
  sheetKb: Number((sheetStat.size / 1024).toFixed(1)),
  pov480: 'assets_source/derived/p1b/style_test_webcam_pov_480p.webp',
  sprites: sprites.map((s) => ({ id: s.key, w: s.width, h: s.height, kb: s.kb })),
}, null, 2));
