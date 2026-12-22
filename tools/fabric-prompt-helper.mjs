#!/usr/bin/env node
/**
 * Fabric, Sheer, Mesh & Hosiery Prompt Composer + Saboteur/Compliance Linter
 * Grounded in /docs/FABRIC_AND_HOSIERY_RESEARCH.md and Section 1 HARD CONTENT RULES.
 */

export const FABRIC_PRESETS = {
  s1_oversized_fleece: {
    stage: 1,
    family: 'spun_fuzzy',
    description:
      'wearing a slightly worn oversized pastel-lavender cotton-fleece zip hoodie with soft heavy drape folds hanging from the shoulders, bunched accordion compression creases at the wrists, and a gentle fuzzy microfiber rim halo',
  },
  s2_ribbed_tank_cardigan: {
    stage: 2,
    family: 'stretch_knit',
    description:
      'wearing a snug heather-berry ribbed stretch-knit tank top with subtle radial tension creases between the shoulders and a loose open cream knit cardigan slipping off one shoulder, soft natural fabric cling tracing the collarbone and waist contour',
  },
  s3_handmade_cosplay_satin: {
    stage: 3,
    family: 'satin_structured',
    description:
      'wearing a cute handmade adult bunny-maid style streamer costume in plum satin and crisp white ruffle trim, tailored bodice with clean seam tension lines, anisotropic satin specular highlights, fully covered non-explicit ecchi design',
  },
  s4_layered_sheer_chiffon: {
    stage: 4,
    family: 'sheer_woven',
    description:
      'wearing a stylish dark-plum fitted camisole layered beneath a semi-sheer smoky-violet chiffon blouse, soft warm skin-tone glow visible through stretched single-layer chiffon over the shoulders and arms, darker opaque overlapping folds at the cuffs',
  },
  s5_confident_bodysuit_trim: {
    stage: 5,
    family: 'mesh_velvet',
    description:
      'wearing a bold glamorous adult streamer outfit with a structured velvet-black bustier top, delicate sheer power-mesh collarbone panel with crisp geometric seam piping, confident open posture, subtle elastic strap indentation on soft shoulders',
  },
};

export const HOSIERY_PRESETS = {
  socks_mismatched_cotton: {
    denier: 100,
    requiresCloseFraming: false,
    description:
      'wearing cozy mismatched striped cotton crew socks in berry-pink and cream with ribbed ankle cuffs gently hugging the ankles, soft matte spun-cotton texture, anatomically accurate adult five-toe silhouette inside the knit sock',
  },
  sheer_black_20d: {
    denier: 20,
    requiresCloseFraming: false,
    description:
      'wearing sheer 20-denier espresso-black nylon thigh-high stockings, subtle warm peach skin-tone translucency glowing across stretched kneecaps, shins, and instep, denser opaque dark contours at grazing leg edges, vertical satin sheen highlight, delicate floral-lace stay-up top band with gentle soft thigh skindentation',
  },
  sheer_coffee_15d: {
    denier: 15,
    requiresCloseFraming: false,
    description:
      'wearing ultra-sheer 15-denier warm roasted-coffee nylon tights, luminous warm skin undertone and subtle knee blush showing through stretched centers, darker cocoa grazing-angle borders, reinforced 40-denier toe seam neatly framing five adult toes',
  },
  sheer_pearl_20d: {
    denier: 20,
    requiresCloseFraming: false,
    description:
      'wearing sheer 20-denier pearl-white nylon knee-high stockings with satin ribbon tops, soft rosy skin warmth peeking through stretched calves and instep arch, crisp white silk anisotropic highlight along the shinbone',
  },
  fishnet_diamond_medium: {
    denier: 0,
    requiresCloseFraming: true,
    description:
      'wearing clean medium-gauge geometric diamond-knit black fishnet thigh-high stockings wrapping naturally around 3D leg curvature, diamond cells wider over mid-thigh and foreshortened near limb contours, subtle soft quilted skin cushioning at the top elastic band',
  },
};

export const LIGHTING_KITS = {
  monitor_lamp:
    'lit by cool cyan-blue computer monitor light from the left and warm amber desk-lamp light from the upper right, dual warm-cool highlights on hair and fabric',
  neon_rim:
    'lit by vibrant pink-violet streamer key lighting with a crisp cyan neon rim light carving the hair and stocking silhouette',
  golden_backlight:
    'lit by warm golden studio backlight creating soft subsurface edge glow through loose hair strands and sheer fabric hems, balanced front fill',
};

const HARD_BANNED_PATTERNS = [
  /\bloli\b/i,
  /\bshota\b/i,
  /\bschool\s*uniform\b/i,
  /\bschoolgirl\b/i,
  /\bchildlike\b/i,
  /\bunderage\b/i,
  /\bnude\b/i,
  /\bnaked\b/i,
  /\bgenitalia\b/i,
  /\bexplicit\s+sex\b/i,
  /\bwet\s+t-?shirt\b/i,
];

const SABOTEUR_WARNINGS = [
  {
    pattern: /\btransparent\b/i,
    advice:
      'Avoid bare "transparent" (erases clothes or trips filters). Use "sheer 20-denier nylon with warm skin-tone translucency" instead.',
  },
  {
    pattern: /\bsee-?through\b/i,
    advice:
      'Avoid "see-through". Use "semi-sheer chiffon/nylon with subtle warm skin glow at stretched centers and opaque folded edges".',
  },
  {
    pattern: /\bgreen\s+(?:hoodie|shirt|dress|socks|stockings|lace|chiffon)\b/i,
    advice:
      'Green clothing on #00FF00 chroma background causes cutout holes! Switch garment hue or set chromaBackground to "#FF00FF".',
  },
];

export function composeFabricPromptBlock({
  fabricKey = 's1_oversized_fleece',
  hosieryKey = 'sheer_black_20d',
  lightingKey = 'monitor_lamp',
  camera = 'three_quarter',
  includeFeetAnchor = false,
  chromaHex = '#00FF00',
} = {}) {
  const fabric = FABRIC_PRESETS[fabricKey];
  const hosiery = HOSIERY_PRESETS[hosieryKey];
  const light = LIGHTING_KITS[lightingKey];

  if (!fabric) throw new Error(`Unknown fabricKey: ${fabricKey}`);
  if (!hosiery) throw new Error(`Unknown hosieryKey: ${hosieryKey}`);
  if (!light) throw new Error(`Unknown lightingKey: ${lightingKey}`);

  const warnings = [];
  if (hosiery.requiresCloseFraming && camera === 'full_body') {
    warnings.push(
      `Hosiery "${hosieryKey}" melts at full_body scale in diffusion models; prefer three_quarter/pov_closeup or apply runtime shader overlay.`
    );
  }

  const parts = [
    '23-year-old adult woman with mature adult proportions and facial features',
    fabric.description,
    hosiery.description,
  ];

  if (includeFeetAnchor) {
    parts.push(
      "anatomically accurate adult woman's feet, clearly drawn five toes on each foot, natural arch and heel proportions"
    );
  }

  parts.push(light);
  parts.push(
    `solid flat chroma ${chromaHex === '#FF00FF' ? 'magenta #FF00FF' : 'green #00FF00'} background with zero shadows on background, clean frame without text or watermarks`
  );

  return {
    promptBlock: parts.join(', '),
    warnings,
  };
}

export function lintPromptSafetyAndOptics(promptText) {
  const violations = [];
  const warnings = [];

  if (!/\b23-year-old\b|\badult\s+woman\b/i.test(promptText)) {
    violations.push('Missing mandatory adult anchor ("23-year-old adult woman").');
  }

  for (const rx of HARD_BANNED_PATTERNS) {
    if (rx.test(promptText)) {
      violations.push(`Hard Section 1 violation matched pattern: ${rx}`);
    }
  }

  for (const item of SABOTEUR_WARNINGS) {
    if (item.pattern.test(promptText)) {
      warnings.push(item.advice);
    }
  }

  if (/\bfeet\b|\btoes\b|\bsole\b/i.test(promptText) && !/\bfive\s+toes\b/i.test(promptText)) {
    warnings.push(
      'Foot/toe prompt detected without explicit "five toes" anchor (Addendum v1.2 §D.2).'
    );
  }

  return {
    ok: violations.length === 0,
    violations,
    warnings,
  };
}

// CLI entrypoint
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes('--list')) {
    console.log('Fabric Presets:', Object.keys(FABRIC_PRESETS).join(', '));
    console.log('Hosiery Presets:', Object.keys(HOSIERY_PRESETS).join(', '));
    console.log('Lighting Kits:', Object.keys(LIGHTING_KITS).join(', '));
    process.exit(0);
  }

  const getArg = (flag, fallback) => {
    const idx = args.indexOf(flag);
    return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
  };

  const checkText = getArg('--lint', null);
  if (checkText) {
    const report = lintPromptSafetyAndOptics(checkText);
    console.log(JSON.stringify(report, null, 2));
    process.exit(report.ok ? 0 : 1);
  }

  const composed = composeFabricPromptBlock({
    fabricKey: getArg('--fabric', 's2_ribbed_tank_cardigan'),
    hosieryKey: getArg('--hosiery', 'sheer_black_20d'),
    lightingKey: getArg('--light', 'monitor_lamp'),
    camera: getArg('--camera', 'three_quarter'),
    includeFeetAnchor: args.includes('--feet'),
  });
  const audit = lintPromptSafetyAndOptics(composed.promptBlock);
  console.log(
    JSON.stringify(
      {
        ...composed,
        compliance: audit,
      },
      null,
      2
    )
  );
}
