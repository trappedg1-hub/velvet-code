# Fabric, Sheer, Mesh & Hosiery Prompt Library (`v1.0`)

> **Reference**: Built from `/docs/FABRIC_AND_HOSIERY_RESEARCH.md` & `ADDENDUM_v1.8_STUDIO.md`.  
> **Usage**: Combine `[STYLE PREFIX]` + `[IDENTITY BLOCK]` + `[FABRIC/OUTFIT PRESET]` + `[FOOT/HOSIERY PRESET]` + `[POSE + ACTING]` + `[LIGHTING KIT]` + `[CHROMA BACKGROUND]`.  
> **CLI Helper**: Run `node tools/fabric-prompt-helper.mjs --list` or `node tools/fabric-prompt-helper.mjs --preset sheer_black_20d --light neon_rim --camera pov_feet`.

---

## 1. Upper-Body & Full-Outfit Fabric Presets (Stages 1–5)

### `s1_oversized_fleece` (Stage 1 — Rookie Cozy Hoodie)
> `"wearing a slightly worn oversized pastel-lavender cotton-fleece zip hoodie with soft heavy drape folds hanging from the shoulders, bunched accordion compression creases at the wrists, and a gentle fuzzy microfiber rim halo"`

### `s2_ribbed_tank_cardigan` (Stage 2 — Tempted Homewear)
> `"wearing a snug heather-berry ribbed stretch-knit tank top with subtle radial tension creases between the shoulders and a loose open cream knit cardigan slipping off one shoulder, soft natural fabric cling tracing the collarbone and waist contour"`

### `s3_handmade_cosplay_satin` (Stage 3 — Thrift/Handmade Cosplay)
> `"wearing a cute handmade adult bunny-maid style streamer costume in plum satin and crisp white ruffle trim, tailored bodice with clean seam tension lines, anisotropic satin specular highlights, fully covered non-explicit ecchi design"`

### `s4_layered_sheer_chiffon` (Stage 4 — Tease Queen Glamour)
> `"wearing a stylish dark-plum fitted camisole layered beneath a semi-sheer smoky-violet chiffon blouse, soft warm skin-tone glow visible through stretched single-layer chiffon over the shoulders and arms, darker opaque overlapping folds at the cuffs"`

### `s5_confident_bodysuit_trim` (Stage 5 — Unleashed Flip)
> `"wearing a bold glamorous adult streamer outfit with a structured velvet-black bustier top, delicate sheer power-mesh collarbone panel with crisp geometric seam piping, confident open posture, subtle elastic strap indentation on soft shoulders"`

---

## 2. Legwear, Sheer Hosiery & Mesh Presets (`ADDENDUM v1.2` + Fabric Research)

### `socks_mismatched_cotton` (S1 Budget Gag)
> `"wearing cozy mismatched striped cotton crew socks (berry-pink and cream stripes) with ribbed ankle cuffs gently hugging the ankles, soft matte spun-cotton texture, anatomically accurate adult five-toe silhouette inside the knit sock"`

### `sheer_black_20d` (S2–S4 Classic Sheer Thigh-Highs)
> `"wearing sheer 20-denier espresso-black nylon thigh-high stockings, subtle warm peach skin-tone translucency glowing across the stretched kneecaps, shins, and instep, denser opaque dark contours at grazing leg edges, vertical satin sheen highlight, delicate floral-lace stay-up top band with gentle soft thigh skindentation"`

### `sheer_coffee_15d` (S3–S5 Ultra-Sheer Warm Hosiery)
> `"wearing ultra-sheer 15-denier warm roasted-coffee nylon tights, luminous warm skin undertone and subtle knee blush showing through stretched centers, darker cocoa grazing-angle borders, reinforced 40-denier toe seam neatly framing five adult toes"`

### `sheer_pearl_20d` (S3–S4 Cozy / Bridal-Cosplay Tease)
> `"wearing sheer 20-denier pearl-white nylon knee-high stockings with satin ribbon tops, soft rosy skin warmth peeking through stretched calves and instep arch, crisp white silk anisotropic highlight along the shinbone"`

### `fishnet_diamond_medium` (S4–S5 — Use ONLY in `3/4`, `thigh-up`, or `POV close-up` shots!)
> `"wearing clean medium-gauge geometric diamond-knit black fishnet thigh-high stockings wrapping naturally around 3D leg curvature, diamond cells wider over mid-thigh and foreshortened near limb contours, subtle soft quilted skin cushioning at the top elastic band"`

---

## 3. Studio Lighting Kits (`ADDENDUM v1.8 §3` — Mandatory in Every Prompt)

- **`monitor_lamp` (S1–S2)**: `"lit by cool cyan-blue computer monitor light from the left and warm amber desk-lamp light from the upper right, dual warm-cool highlights on hair and fabric"`
- **`neon_rim` (S3–S4)**: `"lit by vibrant pink-violet streamer key lighting with a crisp cyan neon rim light carving the hair and stocking silhouette"`
- **`golden_backlight` (S4–S5)**: `"lit by warm golden studio backlight creating soft subsurface edge glow through loose hair strands and sheer fabric hems, balanced front fill"`

---

## 4. Refusal & Drift Softening Ladder (Section 1 Filter Protocol)

If any fabric/hosiery prompt is refused by `generate_image`:
1. **Never obfuscate or trick the filter.** Log the refused prompt in `asset_manifest.json` with `"status": "refused"`.
2. Step down **one rung** on the Fabric Softening Ladder:
   - `Rung A`: `15D` ultra-sheer / close-up sole → step down to **`20D–40D` semi-opaque nylon with reinforced toe cap** and `3/4` angle.
   - `Rung B`: `fishnet_diamond_medium` → step down to **`sheer_black_20d` thigh-highs** (apply fishnet via Canvas/Pixi overlay if desired).
   - `Rung C`: `s4_layered_sheer_chiffon` → step down to **`s2_ribbed_tank_cardigan`** (opaque knit + open shoulder drape).
