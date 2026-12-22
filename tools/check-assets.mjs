#!/usr/bin/env node
/**
 * CI & Pre-build Gate:
 * 1. Validates public/assets/asset_manifest.json schema and statuses.
 * 2. Ensures any 'generated' or 'approved' asset exists in public/ and obeys byte budgets
 *    (<= 250 KB per character/foreground sprite, < 3 MB initial stage load).
 * 3. Validates 100% key parity and non-empty strings between src/i18n/en.json and src/i18n/ru.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = path.join(ROOT, 'public', 'assets', 'asset_manifest.json');
const EN_PATH = path.join(ROOT, 'src', 'i18n', 'en.json');
const RU_PATH = path.join(ROOT, 'src', 'i18n', 'ru.json');

const VALID_STATUSES = new Set(['todo', 'generated', 'approved', 'refused']);
const CHARACTER_CATEGORIES = new Set(['heroine', 'heroine_pov', 'foreground']);

const errors = [];

function checkManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    errors.push(`Missing manifest: ${MANIFEST_PATH}`);
    return;
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  } catch (err) {
    errors.push(`Invalid JSON in asset_manifest.json: ${err.message}`);
    return;
  }

  const maxCharBytes = manifest?.budgets?.maxCharacterImageBytes ?? 256_000;
  const maxInitialBytes = manifest?.budgets?.maxInitialLoadBytes ?? 3_145_728;

  if (!Array.isArray(manifest.assets)) {
    errors.push('asset_manifest.json "assets" must be an array.');
    return;
  }

  const seenIds = new Set();
  let initialStageBytes = 0;

  for (const item of manifest.assets) {
    const reqFields = [
      'id',
      'stage',
      'category',
      'outfit',
      'pose',
      'expression',
      'prompt',
      'status',
      'filePath',
      'tags',
    ];
    for (const f of reqFields) {
      if (item[f] === undefined || item[f] === null) {
        errors.push(`Asset "${item.id ?? 'UNKNOWN'}" missing required field "${f}".`);
      }
    }

    if (seenIds.has(item.id)) {
      errors.push(`Duplicate asset id "${item.id}" in manifest.`);
    }
    seenIds.add(item.id);

    if (!VALID_STATUSES.has(item.status)) {
      errors.push(`Asset "${item.id}" has invalid status "${item.status}".`);
    }

    if (!Array.isArray(item.tags)) {
      errors.push(`Asset "${item.id}" tags must be an array.`);
    }

    if (item.status === 'generated' || item.status === 'approved') {
      const diskPath = path.join(ROOT, 'public', item.filePath);
      if (!fs.existsSync(diskPath)) {
        errors.push(
          `Asset "${item.id}" has status "${item.status}" but file does not exist: public/${item.filePath}`
        );
      } else {
        const size = fs.statSync(diskPath).size;
        if (CHARACTER_CATEGORIES.has(item.category) && size > maxCharBytes) {
          errors.push(
            `Character asset "${item.id}" exceeds ${maxCharBytes} bytes (${size} bytes).`
          );
        }
        if (item.stage <= 1) {
          initialStageBytes += size;
        }
      }
    }
  }

  if (initialStageBytes > maxInitialBytes) {
    errors.push(
      `Initial Stage 0/1 asset payload (${initialStageBytes} bytes) exceeds 3 MB budget (${maxInitialBytes} bytes).`
    );
  }
}

function flattenKeys(obj, prefix = '') {
  const out = new Map();
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      for (const [subK, subV] of flattenKeys(v, next)) {
        out.set(subK, subV);
      }
    } else {
      out.set(next, v);
    }
  }
  return out;
}

function checkI18n() {
  if (!fs.existsSync(EN_PATH) || !fs.existsSync(RU_PATH)) {
    errors.push('Missing src/i18n/en.json or src/i18n/ru.json.');
    return;
  }

  const en = flattenKeys(JSON.parse(fs.readFileSync(EN_PATH, 'utf8')));
  const ru = flattenKeys(JSON.parse(fs.readFileSync(RU_PATH, 'utf8')));

  for (const [key, val] of en) {
    if (!ru.has(key)) {
      errors.push(`Missing RU translation key: "${key}"`);
    }
    if (typeof val === 'string' && val.trim().length === 0) {
      errors.push(`Empty EN translation string at "${key}"`);
    }
  }

  for (const [key, val] of ru) {
    if (!en.has(key)) {
      errors.push(`Extra RU translation key missing in EN: "${key}"`);
    }
    if (typeof val === 'string' && val.trim().length === 0) {
      errors.push(`Empty RU translation string at "${key}"`);
    }
  }
}

checkManifest();
checkI18n();

if (errors.length > 0) {
  console.error('❌ Asset & i18n gate failed:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log('✅ Asset manifest, size budgets, and RU/EN i18n parity verified.');
