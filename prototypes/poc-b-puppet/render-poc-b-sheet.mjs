#!/usr/bin/env node
/**
 * Generates a 4-frame visual proof sheet for Phase 0.5 PoC B:
 * Layered 2D Mannequin Puppet (Breathing, Blink, Hair Strip-Sway, Hosiery Swap, 480p Webcam Filter).
 * Uses placeholder geometric mannequin shapes only (zero AI heroine art per Addendum v1.3 §B).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT_DIR = path.join(ROOT, 'prototypes', 'poc-b-puppet');

function buildFrameSvg({ title, swayPx, blink, fishnet, webcam480p }) {
  const W = 320;
  const H = 460;

  const legFill = fishnet ? '#FFDCC8' : 'url(#sheer20d)';
  const fishnetLines = fishnet
    ? Array.from({ length: 12 }, (_, idx) => {
        const y = 275 + idx * 14;
        return `<line x1="108" y1="${y}" x2="212" y2="${y + 26}" stroke="#1F1229" stroke-width="1.4" opacity="0.82"/>
                <line x1="212" y1="${y}" x2="108" y2="${y + 26}" stroke="#1F1229" stroke-width="1.4" opacity="0.82"/>`;
      }).join('')
    : '';

  const eyeMarkup = blink
    ? `<line x1="142" y1="118" x2="154" y2="118" stroke="#2B163D" stroke-width="3" stroke-linecap="round"/>
       <line x1="166" y1="118" x2="178" y2="118" stroke="#2B163D" stroke-width="3" stroke-linecap="round"/>`
    : `<ellipse cx="148" cy="118" rx="5.5" ry="7.5" fill="#A855F7"/>
       <ellipse cx="172" cy="118" rx="5.5" ry="7.5" fill="#A855F7"/>
       <circle cx="146" cy="115" r="2" fill="#FFF"/>
       <circle cx="170" cy="115" r="2" fill="#FFF"/>`;

  const webcamOverlay = webcam480p
    ? `
      <!-- Scanlines + Vignette + Chromatic Shift Hint + Cracked Lens + BOOP Smudge -->
      <rect width="${W}" height="${H}" fill="url(#scan)" opacity="0.22"/>
      <rect width="${W}" height="${H}" fill="url(#vig)"/>
      <polyline points="255,40 278,92 320,108" fill="none" stroke="rgba(220,245,255,0.65)" stroke-width="2"/>
      <line x1="278" y1="92" x2="266" y2="132" stroke="rgba(220,245,255,0.5)" stroke-width="1.6"/>
      <circle cx="160" cy="215" r="46" fill="url(#smudge)"/>
      <text x="160" y="218" fill="#FFF59D" stroke="#140826" stroke-width="3" paint-order="stroke" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">BOOP!</text>
      <circle cx="24" cy="62" r="5" fill="#FF3B6B"/>
      <text x="35" y="66" fill="#FF6B8B" font-family="sans-serif" font-size="11" font-weight="bold">REC 480p · FISHEYE</text>
    `
    : '';

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#251542"/>
          <stop offset="100%" stop-color="#11091F"/>
        </linearGradient>
        <linearGradient id="sheer20d" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1A111B"/>
          <stop offset="30%" stop-color="#4B3342"/>
          <stop offset="50%" stop-color="#A8797D"/>
          <stop offset="70%" stop-color="#4B3342"/>
          <stop offset="100%" stop-color="#1A111B"/>
        </linearGradient>
        <radialGradient id="vig" cx="50%" cy="50%" r="65%">
          <stop offset="45%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="100%" stop-color="rgba(4,2,10,0.68)"/>
        </radialGradient>
        <radialGradient id="smudge" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(255,215,245,0.52)"/>
          <stop offset="100%" stop-color="rgba(180,235,255,0)"/>
        </radialGradient>
        <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1" fill="#FFFFFF"/>
        </pattern>
        <clipPath id="legsClip">
          <rect x="116" y="292" width="38" height="142" rx="14"/>
          <rect x="166" y="292" width="38" height="142" rx="14"/>
        </clipPath>
      </defs>

      <rect width="${W}" height="${H}" fill="url(#bg)"/>

      <!-- Back Hair Sway Layer -->
      <path d="M122,95 Q${98 + swayPx},165 ${104 + swayPx * 1.4},235 Q122,225 130,170 Z" fill="#D8CCF2" stroke="#281538" stroke-width="2.5"/>
      <path d="M198,95 Q${222 + swayPx},165 ${216 + swayPx * 1.4},235 Q198,225 190,170 Z" fill="#D8CCF2" stroke="#281538" stroke-width="2.5"/>

      <!-- Upper Thighs + Skindentation -->
      <rect x="116" y="252" width="38" height="44" rx="10" fill="#FFE2D4" stroke="#281538" stroke-width="2.5"/>
      <rect x="166" y="252" width="38" height="44" rx="10" fill="#FFE2D4" stroke="#281538" stroke-width="2.5"/>

      <!-- Masked Lower Legs (20D Sheer Espresso OR Fishnet Overlay) -->
      <g clip-path="url(#legsClip)">
        <rect x="114" y="290" width="42" height="148" fill="${legFill}"/>
        <rect x="164" y="290" width="42" height="148" fill="${legFill}"/>
        ${fishnetLines}
      </g>
      <rect x="116" y="288" width="38" height="9" rx="2" fill="#221329"/>
      <rect x="166" y="288" width="38" height="9" rx="2" fill="#221329"/>

      <!-- Cozy Hoodie Torso -->
      <rect x="104" y="156" width="112" height="106" rx="24" fill="#43286E" stroke="#FF85D8" stroke-width="2.5"/>

      <!-- Adult Mannequin Head + Blush + Blink -->
      <ellipse cx="160" cy="118" rx="34" ry="40" fill="#FFE4D6" stroke="#281538" stroke-width="2.5"/>
      <ellipse cx="141" cy="128" rx="7.5" ry="3.8" fill="rgba(255,105,180,0.48)"/>
      <ellipse cx="179" cy="128" rx="7.5" ry="3.8" fill="rgba(255,105,180,0.48)"/>
      ${eyeMarkup}

      <!-- Front Side Hair Locks -->
      <path d="M128,90 Q${114 + swayPx * 0.8},142 ${118 + swayPx},188 Q130,176 134,132 Z" fill="#E5DCFA" stroke="#281538" stroke-width="2"/>
      <path d="M192,90 Q${206 + swayPx * 0.8},142 ${202 + swayPx},188 Q190,176 186,132 Z" fill="#E5DCFA" stroke="#281538" stroke-width="2"/>

      ${webcamOverlay}

      <!-- Top Header Strip -->
      <rect width="${W}" height="36" fill="#120921"/>
      <text x="${W / 2}" y="23" fill="#7EF9FF" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">${title}</text>
    </svg>
  `;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const frames = [
    { title: '1. Idle + 20D Sheer Espresso Mask', swayPx: 0, blink: false, fishnet: false, webcam480p: false },
    { title: '2. 100ms Blink + Hair Strip-Sway', swayPx: 14, blink: true, fishnet: false, webcam480p: false },
    { title: '3. Runtime Fishnet Mask (0 Regen!)', swayPx: -8, blink: false, fishnet: true, webcam480p: false },
    { title: '4. 480p Cracked Webcam + BOOP!', swayPx: 6, blink: false, fishnet: false, webcam480p: true },
  ];

  const buffers = await Promise.all(
    frames.map((f) => sharp(Buffer.from(buildFrameSvg(f))).png().toBuffer())
  );

  const outPath = path.join(OUT_DIR, 'poc_b_puppet_and_webcam_sheet.png');
  await sharp({
    create: { width: 320 * 4, height: 460, channels: 4, background: '#120921' },
  })
    .composite(buffers.map((input, idx) => ({ input, left: idx * 320, top: 0 })))
    .png()
    .toFile(outPath);

  console.log(JSON.stringify({ pocB: path.relative(ROOT, outPath) }, null, 2));
}

await main();
