# `character_bible.md` — CANON LOCK (Phase 1B)

**Status**: `LOCKED v1.0` — approved candidate **C**, style direction **B (hybridized with A's line discipline)**.
**Applies to**: every future image prompt, sprite, webtoon panel, UI avatar, and voice line.
**Hard Content Rules (`MASTER_BRIEF §1`)** override anything in this file if they ever conflict.

**Studio Credits (`ADDENDUM v1.8`)**  
- **Lead**: Character Designer, Art Director  
- **Support**: Lua/Technical Artist, Compliance & License Officer, Localization Lead

---

## 1. Character Identity (Canon)

| Field | Value |
| :--- | :--- |
| **Full name** | Reina Morimoto (`レイナ・森本`) |
| **StreamNest handle** | `@ReiVolt` |
| **Age** | **23** (adult; stated explicitly in `lore`, HUD age badge, and every single image prompt) |
| **Height / build** | 168 cm; tall, curvy adult hourglass; long legs; **mature adult proportions (≈1:7 head-to-body)** |
| **Occupation** | Evening convenience-store clerk (part-time). **Streaming is the side hustle, not a music career.** |
| **Setup** | Beginner streamer desk in the corner of a rented room: cracked secondhand laptop, `480p` clip-on webcam, budget USB mic on a scissor boom, one ring light, instant-noodle cup, tangled cables, sticky notes on the wall |
| **Living situation** | Tiny rented corner room in an old low-rise; grumpy neighbour shares a thin wall — she streams late and talks quietly |
| **Archetype** | Cool-outside / pudding-inside **gap-moe** — sharp *tsurime* beauty who turns into a stammering blush puddle the second chat compliments her |
| **Why she streams** | Store wages barely cover rent; she wants to be *seen* and *talked to* after midnight, and the tips are a comedic budget lever, never a coercion |
| **Comedy engine** | She must whisper for the neighbour while chat spams increasingly unhinged dares → whisper-shouting, explosive blushing, delicious self-inflicted humiliation at her own knockout |
| **Agency rule** | She sets every dare tier, every outfit, and every boundary. Chat never coerces. Donations are *her* budget lever, comedy-framed. |

---

## 2. `IDENTITY BLOCK` (verbatim — paste into every prompt, never paraphrase)

```text
Reina Morimoto, 23-year-old adult woman, mature adult facial structure with tall curvy adult hourglass proportions, long silky silver-lilac hair (#DCD3F2) in a high side ponytail on the viewer-right secured by a bold black X-shaped hair clip, sharp upturned crimson-berry tsurime eyes (#E03E7A), small beauty mark above the left collarbone, fair ivory-peach skin (#FFE5DB) with rosy blush (#FF6B9D), matte black cat-ear gaming headset with neon-pink inner ear trim (#FF5CC8)
```

> **Non-negotiables inside the block**: age `23`, `adult` twice, `mature adult facial structure`, `curvy adult proportions`, side ponytail **on the viewer-right**, black **X** clip, **beauty mark above left collarbone**, **cat-ear** headset with **pink inner trim**. Losing any of the five bracketed anchors breaks consistency.

---

## 3. `STYLE PREFIX` (verbatim — the locked house style)

```text
premium modern Korean webtoon and manhwa anime illustration, delicate variable-weight dark-plum lineart (#2A1B3D) with bold outer contour discipline for small-size readability, luscious soft-gradient cel shading with warm subsurface glow on collarbones shoulders and knees, glossy lips, multi-layered jewel-like eye highlights, vibrant saturated violet-pink-cyan palette, 23-year-old adult woman with mature adult facial features and curvy adult proportions
```

**Why this hybrid (Direction B + A's line discipline)**:
- **B (Korean webtoon/manhwa)** gives the premium sugar-gloss skin, jewel eyes, and rich gradient shading that sells the ecchi appeal and matches the webtoon cutscene pipeline.
- **A's bold outer contour** is grafted on top because the game renders sprites down to **64 px silhouettes** and mass-produces `<=250 KB` WebPs; A alone loses skin richness, B alone mushes at small size.
- **C (painterly VN)** rejected as the base: beautiful, but soft painted edges blur at 64 px, cost more bake time, and fight the flat-vector UI.

**Directional reference sheet**: `prototypes/p1b-style/p1b_style_and_pov_sheet.png` (A / B / C + 480p POV test).

---

## 4. Locked Palette (full script: `/docs/color_script.md`)

| Slot | Hex | Usage rule |
| :--- | :--- | :--- |
| Hair base | `#DCD3F2` | Neutral fill under all lighting kits |
| Hair gloss | `#F6F2FF` | Single hard specular band, never a full outline glow |
| Hair shadow | `#9B8EC4` | Cool violet shadow; **never** grey or blue-black |
| Eye iris | `#E03E7A` → `#FF85B3` | Warm berry gradient, darker at the top rim |
| Skin base | `#FFE5DB` | Warm ivory-peach |
| Skin glow | `#FFD9C4` | Subsurface warmth at collarbone / shoulder / kneecap |
| Blush | `#FF6B9D` | Cheeks, ear tips, décolletage, knees — strength string below |

**Blush strength string (gameplay-driven)**: `blush_00 #FFE5DB (none)` → `blush_01 #FFC8CE` → `blush_02 #FFA8B8` → `blush_03 #FF8FA8` → `blush_04 #FF6B9D (full)`. Driven by the *Shyness* meter, applied in code — never re-generated per blush level.

---

## 5. Stage 1 Canon Outfit (`S1_CANON`)

- Oversized secondhand pastel-lavender zip hoodie (`#D8CBF0`), **slipped off one shoulder**, half-zipped over a fitted heather-berry ribbed tank (`#9B5C72`).
- Dark-plum home lounge shorts (`#3A2B44`).
- Berry-and-cream striped cotton crew socks (`#C77E9A` / `#F4ECE6`), relaxed cuff with a soft indentation ring at the ankle.
- Cat-ear headset worn properly in Room Cam; **one earcup pushed back behind the ear** when she leans in for a whisper to chat (Webcam POV).
- **Barefoot is Phase 1C+ only**, and socks always come first (`ADDENDUM v1.2`).

**Fabric behaviour**: hoodie fleece = heavy matte drape folds anchored at shoulders/elbows (`FABRIC_AND_HOSIERY_RESEARCH.md` §Fold Taxonomy); ribbed tank = vertical tension ribs that thin across the bust and gather at the hem; cotton sock = soft cuff compression ring, no glossy sheen.

---

## 6. Expression & Pose Discipline

- **Eyes**: *tsurime* — outer corner lifted, upper lid weighted. Under fluster the lid relaxes toward *jitome*. Never round/childlike (`Section 1`).
- **Brows**: thin, sharply angled; one brow cocked is her signature smug beat.
- **Mouth**: small fanged smirk; the "wobble" (lip pressed, corners down) is her flustered tell.
- **Hands**: five fingers, always; grab beats anchor on the headphone cup, the mic boom, the noodle cup, or the hoodie drawstring.
- **Feet**: five toes, articulated metatarsal arch, sock seams aligned to the toe box (`ADDENDUM v1.2`). Foot content gated by the in-game `Foot content ON/OFF` toggle.
- **Props**: the desk is her stage — mic on its boom, ring light, cracked laptop, and the ever-present noodle cup. She hides behind the cup or grabs the boom when flustered.

---

## 7. Prompt Assembly Order (production recipe)

1. `STYLE PREFIX` (§3)
2. `IDENTITY BLOCK` (§2)
3. Outfit block (`S1_CANON` or the mapped stage outfit)
4. Pose / camera / POV block (`assets_source/prompts/library.md`)
5. Lighting kit (`KIT_MONITOR_LAMP` / `KIT_NEON_RIM` / `KIT_GOLDEN_BACKLIGHT`)
6. Compliance tail: `anatomically accurate adult five-fingered hands, adult five-toe anatomy, no text, no watermark` + chroma line if keying (`isolated on a solid flat pure #00FF00 chroma green background, zero shadows on background`)
7. Reference images: turnaround + locked `idle` for the same outfit via `generate_image({ images: [...] })`

---

## 8. Do / Never

**DO**
- Keep the violet-pink-cyan triad; it carries the "StreamNest night" brand.
- Keep the `X` clip and cat ears readable at every crop.
- Give her a reason to lean in: mic proximity, headphone adjustment, reading chat over her own shoulder.
- Let the room tell the money story (secondhand gear, duct-taped boom arm, one ring light, instant noodles).

**NEVER**
- No school uniforms, school settings, or childlike styling (`Section 1` veto).
- No explicit anatomy, no sex acts, no fluids; nudity implied only.
- No third-party character likeness, no real brand logos (gear is fictional: `NuvoCam 480` webcam, `WispMic` USB mic, `VoltWave` cat-ear headset).
- Do not re-generate blush/sweat/breath per level — those are shader/runtime layers.
- Do not dump the raw 3 MB generations into the bundle; only keyed, trimmed `<=250 KB` WebP ships.

---

## 9. Asset Naming & Manifest Convention

```
assets_source/canon/reina/S1/            ← approved source (kept, not shipped raw)
assets/img/heroine/reina_s1_idle.webp    ← shipped sprite (<= 250 KB, trimmed, anchored)
assets/img/heroine/reina_s1_blink.webp
assets/img/heroine/reina_s1_mouth_a.webp
public/assets/asset_manifest.json        ← id / path / bytes / anchor / status
```

- Sprite naming: `reina_s<stage>_<outfit>_<action>.webp`
- Every shipped sprite needs a manifest entry with `anchor {x,y}` from `tools/chroma-cutout.mjs` (bottom-center foot anchor).
- Refusal logging: if the generator refuses a prompt, write `"status": "refused"` in the manifest and soften pose/outfit/angle — never rephrase around filters.

---

## 10. Studio Review Log (Phase 1B)

- **Character Designer**: `PASS` — identity anchors survive all three style translations without drift.
- **Art Director**: `PASS` — B+A hybrid holds 64 px silhouette clarity (ponytail + cat ears + X clip read instantly).
- **Technical Artist**: `PASS` — all three keyed cleanly to `65–76 KB` WebP at `q86`; zero green fringe on silver-lilac hair, anchor `0.4987, 0.9938` stable.
- **Compliance Officer**: `PASS` — 23-year-old adult language, mature proportions, no explicit content, brand-free set dressing.
