export function composeFabricPromptBlock(options?: {
  fabricKey?: string;
  hosieryKey?: string;
  lightingKey?: string;
  camera?: string;
  includeFeetAnchor?: boolean;
  chromaHex?: string;
}): {
  promptBlock: string;
  warnings: string[];
};

export function lintPromptSafetyAndOptics(promptText: string): {
  ok: boolean;
  violations: string[];
  warnings: string[];
};
