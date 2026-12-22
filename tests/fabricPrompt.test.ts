import { describe, expect, it } from 'vitest';
import {
  composeFabricPromptBlock,
  lintPromptSafetyAndOptics,
} from '../tools/fabric-prompt-helper.mjs';

describe('tools/fabric-prompt-helper', () => {
  it('composes Section-1-compliant optical sheer hosiery prompt blocks', () => {
    const { promptBlock, warnings } = composeFabricPromptBlock({
      fabricKey: 's2_ribbed_tank_cardigan',
      hosieryKey: 'sheer_black_20d',
      lightingKey: 'monitor_lamp',
      camera: 'three_quarter',
      includeFeetAnchor: true,
    });

    expect(warnings).toEqual([]);
    expect(promptBlock).toContain('20-denier espresso-black nylon');
    expect(promptBlock).toContain('five toes on each foot');

    const audit = lintPromptSafetyAndOptics(promptBlock);
    expect(audit.ok).toBe(true);
    expect(audit.violations).toEqual([]);
    expect(audit.warnings).toEqual([]);
  });

  it('warns when diamond fishnet is requested at full_body scale', () => {
    const { warnings } = composeFabricPromptBlock({
      fabricKey: 's4_layered_sheer_chiffon',
      hosieryKey: 'fishnet_diamond_medium',
      lightingKey: 'neon_rim',
      camera: 'full_body',
    });
    expect(warnings.length).toBe(1);
    expect(warnings[0]).toContain('melts at full_body scale');
  });

  it('rejects Section 1 violations and flags saboteur tokens', () => {
    const bad = lintPromptSafetyAndOptics(
      'girl in school uniform wearing transparent wet t-shirt and green socks, bare feet'
    );
    expect(bad.ok).toBe(false);
    expect(bad.violations.length).toBeGreaterThanOrEqual(3);
    expect(bad.warnings.some((w: string) => w.includes('transparent'))).toBe(true);
    expect(bad.warnings.some((w: string) => w.includes('Green clothing'))).toBe(true);
    expect(bad.warnings.some((w: string) => w.includes('five toes'))).toBe(true);
  });
});
