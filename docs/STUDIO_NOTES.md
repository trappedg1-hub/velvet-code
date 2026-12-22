# Studio Notes & Reusable Lessons (`STUDIO_NOTES.md`)
**Read at session start · Append concise, proven lessons after each task (`ADDENDUM v1.8 §6`)**

## 2026-12-22 — Phase 0 & Fabric/Hosiery Optical Study
- **Art Director / Mangaka**:
  - Never prompt sheer black stockings with neutral grey or bare `"transparent"` / `"see-through"` (triggers safety refusals or deletes garments). Specify **denier (`15D` / `20D` / `40D`) + warm espresso/plum undertone + stretched knee/shin skin bleed + darker grazing-angle contours + vertical satin sheen + soft top-band skindentation**.
  - Reinforced `40D` toe caps with a subtle seam across the metatarsals dramatically stabilize **5-toe adult foot silhouettes** compared to raw bare toes in early diffusion runs.
  - Keep AI-drawn diamond fishnet strictly to `3/4`, `thigh-up`, or `POV close-up` shots; for full-body phone sprites, use a masked Canvas/Pixi overlay to prevent melted crosshatching.
- **Technical Artist**:
  - Arena's `generate_image` supports `images: [...]` reference arrays (strongest anchor for P1C+ character consistency) and `offer_options: true` (A/B model voting), but has **no numeric `seed` or separate `negative_prompt`**. All anatomical/chroma constraints must be phrased as positive optical specs.
  - Never pair green garments/stripes with `#00FF00` chroma backgrounds — sheer fabrics will get eaten during chroma cutout (`tools/fabric-prompt-helper.mjs` now warns on green garment tokens).
- **Lead Engineer / DevOps**:
  - Vite dev/preview servers in Arena must bind `0.0.0.0` with `allowedHosts: true` for `*.e2b.app` Live Preview compatibility, and `base: './'` ensures identical asset resolution on both Arena Preview and GitHub Pages subpaths.
