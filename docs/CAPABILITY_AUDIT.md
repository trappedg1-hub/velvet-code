# Phase 0 Capability Audit & Plan Adjustments

**Date**: 2026-12-22 (UTC)  
**Repository**: `trappedg1-hub/velvet-code`  
**Session Branch**: `arena/b3cfd93d-velvet-code` (branched from `main` @ `bb68c4e`)

Every capability below was **verified directly** in the sandbox environment and tool schema before designing the workflow.

---

## 1. Verified Tool Matrix

| Capability | Status | Verified Details & Constraints |
| :--- | :--- | :--- |
| **Repo Read / Write** | **YES** | Full file creation, editing, reading (`read_file`, `write_file`, `edit_file`) rooted at `/home/user/velvet-code`. Automatic turn-end snapshot persistence (~128 MB / 10,000 files cap). |
| **Git & GitHub CLI (`git`, `gh`)** | **YES (Single-Branch Bound)** | Pre-authenticated as `trappedg1-hub`. Can commit, push, open/update/merge PRs, and manage issues/releases. **Constraint**: Arena binds each session to its fixed branch (`arena/b3cfd93d-velvet-code`); switching/creating/renaming branches is disallowed inside the session. |
| **Terminal (`bash`)** | **YES** | Linux sandbox with `Node.js v22.22.3`, `npm 10.9.8`, `Python 3.11.2`, `ImageMagick (/usr/bin/convert)`, `git`, `gh`. |
| **Live Browser Preview** | **YES** | `start_process` / `get_process_output` / `stop_process` run long-lived servers bound to `0.0.0.0`, automatically exposed to the user via `https://{port}-{sandboxId}.e2b.app`. |
| **Connected Apps** | **YES (`vercel`)** | Vercel connector is enabled in this conversation (optional preview/deploy alongside GitHub Pages). |
| **Internal Image Generation (`generate_image`)** | **YES** | Generates standalone `.png` / `.jpg` files directly into the workspace. Supports optional `offer_options: true` (shows 2 candidate images from different image models side-by-side for user selection; max 3 distinct `offer_options` calls per turn). |
| **Reference-Image / Image-Edit Input** | **YES (`images: [...]`)** | `generate_image` accepts an `images` array of existing workspace file paths to edit, restyle, or keep character identity consistent against a Canon Reference Sheet! |
| **Image Gen Missing Params** | **NO seed / NO separate negative_prompt / NO mask** | `generate_image` does **not** expose numeric `seed`, explicit `width`/`height` parameters, a separate `negative_prompt` field, or alpha-mask inpainting. Avoidance constraints must be written naturally inside `prompt`, and aspect/trimming is normalized by `/tools` post-processing. |
| **File Presentation / Export** | **YES** | `present_file` opens any workspace deliverable (docs, contact sheets, manifests) directly in the Arena viewer; Git push exports code/assets to GitHub; browser `Blob`/string export handles player saves. |
| **Research & Network Access (for P0.5)** | **YES** | `bash` outbound network reaches `github.com`, `codeload.github.com`, `api.github.com`, `registry.npmjs.org`, `pypi.org`, `files.pythonhosted.org`. Agent tools also include `web_search` and `fetch_page`. |
| **Speech Synthesis (Optional)** | **YES** | `add_voice` + `generate_speech` available if spoken lines are ever desired post-MVP (MVP uses text + procedural Web Audio blips per Section 9). |

---

## 2. Concrete Plan Adjustments Based on Real Capabilities

1. **Git Branching Adaptation (Sections 3, 12, & v1.3 E)**:
   - Because Arena tracks work strictly on the session's bound branch (`arena/b3cfd93d-velvet-code`), we **do not** create side branches like `research/phase-0.5` or `feat/phase-1`.
   - Instead, we commit each phase cleanly with Conventional Commits (`chore(p0): ...`, `docs(p0.5): ...`, `art(p1a): ...`) onto `arena/b3cfd93d-velvet-code`, push after every phase, and open/update a PR to `main` when ready to publish to GitHub Pages.

2. **Image Consistency Without Numeric Seeds or Separate Negative Field (Section 7 & v1.1–v1.3)**:
   - Since `generate_image` **supports `images: [...]` reference input**! That is stronger than fixed seeds: once we lock the Canon Reference Sheet in **Phase 1C**, every subsequent generation attaches `/assets_source/canon/heroine_turnaround.png` (and/or outfit base) in `images` with `"same 23-year-old adult woman character as reference image"` plus the verbatim `STYLE PREFIX` + `IDENTITY BLOCK`.
   - Since there is no separate `negative_prompt` parameter, we phrase positive anatomical/framing specs explicitly (`"adult 23-year-old woman with mature proportions, anatomically accurate feet with five toes per foot, solid flat #00FF00 chroma green background with zero cast shadows, clean frame without text or watermarks"`) rather than dumping raw negative tag lists that can confuse text encoders.
   - For **1A / 1B / 1C approval gates**, we will generate contact sheets (`ImageMagick` / `sharp` grid composites saved as PNG and shown via `present_file`) and can also use `offer_options: true` (up to 3 calls per turn) when you want direct A/B model voting.

3. **Chroma Key Color Selection (Section 7.2 & v1.3 D5)**:
   - Default cutout background is `#00FF00` chroma green (with zero green in the heroine's palette/outfits), processed via `sharp` / Node HSV chroma-key + despill + alpha trim → `WebP` (`<= 250 KB`). If an outfit ever uses green, the pipeline supports `#FF00FF` magenta chroma flag per manifest entry.

4. **Legacy Repository Note (`trappedg1-hub/velvet-code`)**:
   - Branch `main` (`bb68c4e`) contained an earlier Python/HTML project (`VELVET CODE`). On working branch `arena/b3cfd93d-velvet-code`, legacy files were cleanly removed so `LIVE BLUSH` starts with a 100% clean repo, zero explicit legacy assets, and `< 3 MB` asset budget (`main` remains completely untouched until you choose to merge a PR).
