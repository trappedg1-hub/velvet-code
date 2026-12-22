# Character Consistency Playbook (`consistency_playbook.md`)

**Studio Credits (`ADDENDUM v1.8` & `ADDENDUM v1.3 §D4`)**  
- **Lead**: Art Director, Character Designer, Technical Artist  
- **Support**: Mangaka / Storyboard Director, Compliance & License Officer  

---

## 1. Capability Mapping: Community Methods vs. Arena `generate_image`

| Consistency Method | Arena `generate_image` Support | How We Use It in Production |
| :--- | :--- | :--- |
| **Turnaround Reference Sheet (`front / 3-4 / side / back`)** | **YES** (`images: [...]` input!) | Generated in **Phase 1C**, saved to `/assets_source/canon/heroine_turnaround.png`, and attached in `images` on every character generation thereafter. |
| **Outfit Base Reference** | **YES** (`images: [...]` input!) | First approved `idle` pose of a new outfit becomes that outfit's visual anchor (`images: [canon_turnaround, outfit_base]`) for all remaining poses of that outfit! |
| **Image Edit / Expression Swap** | **YES** (`images: [base_pose]`) | Pass the approved base pose in `images` and request only a facial expression change (`"same exact pose, outfit, and framing as reference image; change facial expression only to smug teasing wink"`). |
| **Dual-Model Candidate Selection (`offer_options: true`)** | **YES** (max 3 distinct calls/turn) | Used at key approval gates (`1A`, `1B`, `1C`) when comparing model interpretations side-by-side. |
| **Verbatim Identity Block & Style Prefix** | **YES** | Locked in `/docs/character_bible.md` at **Phase 1B**; pasted character-for-character into every single prompt. |
| **Layered / Split Generation (Body + Foreground Limb)** | **YES** | For Webcam POV `"BOOP!"` & feet-up shots (`ADDENDUM v1.2 §D.3`), generate (a) upper-body POV framing and (b) separate foreground socked/stockinged foot sprite on `#00FF00` chroma, composited in code. |
| **Numeric RNG `seed` Lock** | **NO** (not exposed) | Replaced by `images: [...]` visual conditioning + low-entropy 4–5 feature Identity Block. |
| **Separate `negative_prompt` Field** | **NO** (not exposed) | Replaced by positive optical/anatomical phrasing validated by `tools/fabric-prompt-helper.mjs`. |
| **Mask-Based Local Inpainting** | **NO** (full-image edit only) | Blush, sweat drops, tears, hearts, eye-blink frames, hosiery tint, and lens smudges are rendered as **deterministic code/sprite overlays** so body pixels never drift! |
| **IP-Adapter / Custom LoRA / OpenPose ControlNet** | **NO** (not inside Arena) | Documented in **Section 5 (Plan B — Optional Local ComfyUI Workflow)** if local offline batching is ever desired. |

---

## 2. Design Rules for a Drift-Proof Heroine (`Phase 1A` Constraints)

To stay 95%+ consistent across `100+` sprites without a trained LoRA:
1. **4–5 Bold Identity Anchors Maximum**:
   - **1 unmistakable hair silhouette + single/dual clean color** ( passes the **64 px black silhouette test**, `v1.8 §3`).
   - **1 signature eye color + shape** (e.g., warm amber upturned eyes, or soft violet-rose expressive eyes).
   - **1 repeatable facial micro-mark** (e.g., beauty mark under left eye, subtle tired under-eye charm line at S1, or signature eyebrow notch).
   - **1 simple head/neck/wrist accessory** (e.g., taped-cable headset, chunky hair clip, or scrunchy on wrist).
2. **Avoid Generator Drift Traps**:
   - No asymmetric multi-colored clothing prints, no intricate lace tattoos, no complex text logos on shirts (text mutates on every generation), and **never use green `#00FF00`-adjacent hues** in hair, eyes, or sheer clothing so chroma cutouts stay razor-clean.

---

## 3. Step-by-Step Production Loop (Every Batch from Phase 1A → Phase 5)

### Step 1: Assemble Deterministic Prompt
Every prompt strictly follows the 7-slot formula:
```text
[1. LOCKED STYLE PREFIX]
+ [2. LOCKED IDENTITY BLOCK — verbatim, including "23-year-old adult woman, mature adult proportions"]
+ [3. OUTFIT & FABRIC/HOSIERY BLOCK — from /assets_source/prompts/fabric_library.md]
+ [4. POSE & STAGE BODY LANGUAGE — S1 closed -> S5 commanding]
+ [5. EXPRESSION & GAZE — from the 8-emotion vocabulary]
+ [6. CAMERA & STUDIO LIGHTING KIT — monitor_lamp | neon_rim | golden_backlight]
+ [7. CHROMA SPEC — "solid flat chroma green #00FF00 background, zero cast shadows on background, clean frame without text or watermarks"]
```
Run `node tools/fabric-prompt-helper.mjs --lint "<prompt>"` before calling `generate_image`.

### Step 2: Attach Reference Anchors (`P1C` Onward)
- **New Outfit (`idle` pose)**: `images: ['assets_source/canon/heroine_turnaround.png', 'assets_source/canon/heroine_expressions.png']`
- **Additional Pose in Same Outfit**: `images: ['assets_source/canon/heroine_turnaround.png', 'assets_source/raw/<approved_outfit_idle>.png']`
- **Expression Variant of Existing Pose**: Prefer Canvas overlay first; if generating via AI edit, pass `images: ['assets_source/raw/<approved_pose>.png']` with instruction `"keep identical pose, framing, hands, and outfit; change facial expression only to <emotion>"`.

### Step 3: Mandatory 6-Point Quality & Compliance Gate (Before Any Asset Enters Contact Sheet)
Inspect every generated image via `read_file` against all 6 checks:
1. **Adult 23+ Proportions Check (Compliance VETO)**: Mature facial structure, adult head-to-body ratio (`~1:6.8` to `1:7.5`), adult hands and feet. **Immediate discard & regenerate** if the model drifts young/childlike.
2. **Identity Lock Check**: Hair color/parting, eye color, beauty mark/accessory, and bust/hip proportions match `/assets_source/canon/heroine_turnaround.png`.
3. **5-Finger & 5-Toe Anatomy Check (`ADDENDUM v1.2 §D.4`)**: Count fingers on every visible hand and **count exactly 5 toes on every visible foot**. Discard fused, 4-toe, or 6-toe outputs without exception.
4. **Fabric & Hosiery Optics Check (`FABRIC_AND_HOSIERY_RESEARCH.md`)**: Sheer stockings show warm skin bleed at stretched centers + dark grazing contours (not flat black paint); fishnet diamonds follow leg curvature without melted crosshatching.
5. **Chroma Background Purity**: Flat `#00FF00` (or `#FF00FF`) without floor furniture or green clothing bleed.
6. **Filter Refusal Protocol (`Section 1`)**: If refused, **never** obfuscate words; step down one rung on `fabric_library.md §4`, log `"status": "refused"` in `public/assets/asset_manifest.json`, and continue.

### Step 4: Post-Process & Studio Dailies Curation
1. Run `node tools/chroma-cutout.mjs` → despilled, trimmed transparent `.webp` (`<= 250 KB`) + anchor coordinates.
2. Build numbered **Contact Sheet PNG** (`sharp` grid composite) + Studio Critique Rubric score (`R / A / E / C / F / T / S / Comp >= 4`) and present to user via `present_file`.

---

## 4. Plan B (Optional — Documentation Only for Local ComfyUI Execution)

If you ever choose to run supplementary offline batches on your own local GPU outside Arena, use **only open/permissively licensed tooling and weights** (never adult/scraped stolen-art checkpoints):
1. **Engine**: **ComfyUI** (`GPL-3.0` standalone local desktop tool — **never bundled** into our repo or game!).
2. **Workflow Nodes (Concept)**:
   - Load `/assets_source/canon/heroine_turnaround.png` into an **IP-Adapter Face/Character Reference** node (weight `0.70–0.80`) so identity stays locked across seeds.
   - Use **ControlNet OpenPose + Depth ( foot/hand keypoints )** exported from a simple 3D mannequin poser (e.g., Blender `GPL` local scene or PoseMyArt) to guarantee exact foreshortening and 5-toe/5-finger placement on difficult `Webcam POV` angles.
   - Generate on `#00FF00` chroma at `1024×1360`, drop raw PNGs into `/assets_source/raw/`, and run our exact repo command `node tools/chroma-cutout.mjs` to produce matching `.webp` game sprites.
3. **License Note**: Before using any local checkpoint or ControlNet weight for commercial distribution, verify its exact weight license (e.g., `Apache-2.0` / `OpenRAIL-M` commercial-permitting licenses; avoid `CC-BY-NC` non-commercial checkpoints).
