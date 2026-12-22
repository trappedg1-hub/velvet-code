# `color_script.md` — Reina Color Script (Phase 1B lock)

**Purpose**: a single source of truth for every hex value used by art generation, the runtime blush/heat shaders, the UI accent system, and the webtoon colorist pass. If a number is not in this file, it is not canon.

**Studio Credits**: **Lead** — Art Director, Colorist. **Support** — Technical Artist (shader parity), Mangaka (panel tinting).

---

## 1. Character Palette (locked)

| Slot | Hex | Notes |
| :--- | :--- | :--- |
| Hair — base | `#DCD3F2` | Filled flat; lightest over the crown |
| Hair — gloss | `#F6F2FF` | One hard specular band per lock, no bloom halo |
| Hair — shadow | `#9B8EC4` | Cool violet; **never** neutral grey |
| Hair — bridge (transitional) | `#C7BEE6` | Between base and shadow on the ponytail twist |
| Eye — iris top (dark) | `#B92E63` | Upper rim, keeps *tsurime* intensity |
| Eye — iris mid | `#E03E7A` | Canon berry |
| Eye — iris bottom (glow) | `#FF85B3` | Lower light-catch gradient |
| Eye — sclera | `#FBF7FF` | Slightly violet-white, never pure `#FFFFFF` |
| Eye — pupil | `#2A1226` | Soft edge, small |
| Skin — base | `#FFE5DB` | Ivory-peach |
| Skin — warmth / SSS glow | `#FFD9C4` | Collarbone, shoulder cap, kneecap, knuckles |
| Skin — shadow | `#E8B7AE` | Warm shadow, hue-shifted toward rose |
| Skin — deep shadow | `#C98F92` | Under chin, inner thigh, under hip |
| Lips | `#D9577E` | Gloss highlight `#FFC2D1` |
| Blush | `#FF6B9D` | See gradient string §2 |
| Hoodie — base | `#D8CBF0` | Pastel lavender fleece |
| Hoodie — shadow | `#A996CC` | Fold cores |
| Hoodie — highlight | `#EFE7FF` | Shoulder and hip plane |
| Tank — base | `#9B5C72` | Heather berry rib |
| Tank — shadow | `#6E3C50` | Rib valleys |
| Shorts | `#3A2B44` | Dark plum |
| Socks — berry stripe | `#C77E9A` | Cotton, matte |
| Socks — cream stripe | `#F4ECE6` | Cotton, matte |
| Headset — shell | `#231B30` | Matte black-plum |
| Headset — inner ear trim | `#FF5CC8` | Neon pink accent (her signature pop) |
| Hair clip | `#161019` | Bold black `X` |
| Desk gear | `#2B2438` bodies / `#23506B` screen glow | Fictional `NuvoCam 480` webcam, `WispMic` boom mic, cracked laptop |
| Room — wall | `#3C3350` → `#241C33` gradient | Sets the "night room" value floor |
| Accent — StreamNest UI | `#FF5CC8` / `#00E5FF` | Brand pair, used sparingly (≤10% of frame) |

**Value discipline**: the heroine must always be the lightest 20% of the frame. Room values never exceed `#4A4058` except at practical light sources (lamp bulb, LED pads, monitor glow).

---

## 2. Blush / Heat Gradient String (runtime-driven)

Applied as a multiply/overlay shader layer, **never** baked into generations.

| Token | Hex | Opacity | Driver |
| :--- | :--- | :--- | :--- |
| `blush_00` | `#FFE5DB` | 0% | Shyness 0 |
| `blush_01` | `#FFC8CE` | 22% | Shyness 1–25 |
| `blush_02` | `#FFA8B8` | 40% | Shyness 26–50 |
| `blush_03` | `#FF8FA8` | 58% | Shyness 51–75 |
| `blush_04` | `#FF6B9D` | 75% | Shyness 76–100 / Heat spikes |

**Blush placement zones (paint order)**: cheek apples → ear tips → nose bridge → décolletage → knee caps → knuckle backs. Placement follows `FABRIC_AND_HOSIERY_RESEARCH.md` (joint blush under sheer hosiery).

**Sweat/heat specular**: `#FFFFFF` at `28%` opacity over skin highlights only, plus a `#FF85B3` rim at the jaw when Heat > 70. No fluid rendering beyond stylized sparkle — `Section 1` compliant.

---

## 3. Three Locked Lighting Kits

### `KIT_MONITOR_LAMP` — default Room Cam / Stage 1–2
- **Key**: cool cyan monitor spill `#8FE9FF` at `40%` from camera-left.
- **Fill**: warm amber desk lamp `#FFC07A` at `55%` from upper-right.
- **Rim**: 2 px `#F6F2FF` hair edge-light at `30%`.
- **Shadow**: `#2A1B3D` at `45%` multiply.
- **Mood**: cozy, broke, 2 a.m. — the canonical "StreamNest night".

### `KIT_NEON_RIM` — Stage 3–4 "flow state" / hype moments
- **Key**: magenta neon rim `#FF5CC8` at `65%` camera-right.
- **Fill**: deep violet bounce `#7B5CFF` at `25%`.
- **Practical**: ring light `#FFEFF8` + sticky-note wall as small motivated spots.
- **Shadow**: `#180F22` at `60%`.
- **Mood**: club-adjacent, delicious, camera-ready — triggers on Hype ≥ 60.

### `KIT_GOLDEN_BACKLIGHT` — Stage 5 "UNLEASHED" / morning-after glow
- **Key**: golden window backlight `#FFB85C` at `70%` behind her.
- **Fill**: soft warm bounce `#FFE3C4` at `35%` front.
- **Rim**: skin-edge bloom `#FFF1D6` — the only allowed bloom in the game.
- **Shadow**: `#3A2430` at `35%`.
- **Mood**: warm, confident, earned, intimate.

**Kit switching is a runtime tint/LUT layer** over the same sprites — never a re-generation. This preserves consistency and keeps asset budgets flat.

---

## 4. Hosiery & Fabric Color Overlays (`FABRIC_AND_HOSIERY_RESEARCH.md` §3)

| Layer | Denier | Base color | Grazing silhouette | Blend rule |
| :--- | :--- | :--- | :--- | :--- |
| Sheer espresso | `20D` | `#6B4A52` @ `45%` | `#2C1D28` @ `85%` | Screen-over skin, multiply at edges |
| Sheer plum | `15D` | `#7A5570` @ `38%` | `#33203A` @ `80%` | Same, cooler |
| Pearl | `20D` | `#EFE3E8` @ `40%` | `#B9A7B4` @ `78%` | Slight screen, keeps skin warmth |
| Fishnet | — | `#2A1E2E` @ `92%`, `6 px` diamond | `#1A111B` @ `100%` | Diamond diagonal follows limb curvature |
| Opaque heel/toe | `40D` | `#3A2733` @ `100%` | — | Reinforced toe seam = 5-toe anchor |

**Inverse grazing rule**: sheer nylon is *lighter* head-on (skin shows) and *darker* at the silhouette (thread gaps close). Never paint a uniform translucent grey tube.

---

## 5. Mood Arc Across Stages (color storytelling)

| Stage | Dominant temp | Signature accent | Frame feeling |
| :--- | :--- | :--- | :--- |
| 1 — Rookie | Cool cyan + amber | `#8FE9FF` | Pixel soup, dim, small |
| 2 — Tempted | Cyan warming to rose | `#FF9EC4` | Room starts to glow |
| 3 — Fan-Service | Magenta rim | `#FF5CC8` | Confident, saturated |
| 4 — Tease Queen | Magenta + violet haze | `#7B5CFF` | Lush, deliberate |
| 5 — Unleashed | Golden backlight | `#FFB85C` | Warm, spacious, earned |

---

## 6. QA Gate (colorist sign-off)

- [ ] Heroine is the lightest 20% of every frame.
- [ ] No hue outside §1 except motivated practicals.
- [ ] Blush gradient applied per §2, not baked.
- [ ] Silhouette still readable at 64 px and in greyscale (value test).
- [ ] Chroma passes leave no green/yellow fringe on silver-lilac hair.
- [ ] Brand accent colors ≤ 10% of frame area.
