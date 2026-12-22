# Master Prompt Library (`library.md` — Starter v1.0)

> **Companion File**: For detailed sheer denier (`15D–80D`), diamond fishnet, skindentation, and lighting blocks, see [`fabric_library.md`](./fabric_library.md) and CLI tool `node tools/fabric-prompt-helper.mjs`.  
> **Status**: Starter structural library prepared in Phase 0.5; candidate-specific `IDENTITY BLOCK` and winning `STYLE PREFIX` will be locked during **Phase 1A–1B**.

---

## 1. Candidate Style Prefixes (To Be Tested Fairly in Phase 1B)

### Style Candidate 1 — Polished Webtoon / Manhwa Gloss *(Studio Recommended Default)*
```text
high-quality modern Korean webtoon and anime illustration, clean expressive dark-plum lineart, soft cel shading with subtle airbrushed skin warmth and glossy eye/hair highlights, vibrant saturated colors, 23-year-old adult woman with mature adult facial features and proportions
```

### Style Candidate 2 — Crisp Anime Key-Visual Cel + Manga Accents
```text
crisp broadcast-quality anime key visual illustration, bold varied-weight ink lineart, clean two-tone cel shading with subtle manga halftone shadow accents, expressive anime acting, 23-year-old adult woman with mature adult facial features and proportions
```

### Style Candidate 3 — Painterly Soft-Cel Ecchi Comedy Hybrid
```text
polished anime-manhwa hybrid illustration, delicate fine lineart, rich soft-cel subsurface skin shading and tactile fabric rendering, luminous eyes and soft blush gradients, 23-year-old adult woman with mature adult facial features and proportions
```

---

## 2. Camera & Framing Snippets (`ROOM CAM` vs. `WEBCAM POV`)

- **`cam_room_full`**: `"full-body front-three-quarter view, head to toe fully visible inside frame, balanced eye-level camera"`
- **`cam_room_desk`**: `"three-quarter waist-up streamer view seated at a modest desk, slight high-angle monitor perspective"`
- **`cam_pov_lean`**: `"close-up webcam POV selfie angle, slight wide-angle perspective, leaning toward the camera lens, intimate direct eye contact with viewer"`
- **`cam_pov_feet_desk`**: `"webcam POV perspective, adult woman's legs and socked feet resting casually on desk in foreground with natural foreshortening, streamer smiling shyly in midground"`
- **`cam_fg_foot_sprite`** *(separate foreground layer for code compositing!)*: `"isolated foreground element, single adult woman's lower leg and socked foot angled toward viewer lens in playful boop gesture, anatomically accurate five toes, clean silhouette"`

---

## 3. Foot & Hand Anatomy Enforcement Snippets (`ADDENDUM v1.2 §D.2`)

- **Hands Visible**: `"well-drawn expressive adult hands, anatomically accurate five fingers on each hand, natural finger joints"`
- **Feet in Socks / Sheer Hosiery *(Preferred P0/P1 Recipe)*:** `"anatomically accurate adult woman's feet, clearly defined five toes on each foot, reinforced 40-denier stocking toe seam framing five natural toes, warm rosy arch and heel contour"`
- **Bare / Pedicured Adult Feet *(Use Only After P1C Recipe Verification)*:** `"anatomically accurate adult woman's bare feet, exactly five well-proportioned toes on each foot, neat painted toenails, natural adult arch and heel pad, clean lineart"`

---

## 4. Chroma Background Snippets (Cutout Pipeline)

- **Default Green Chroma (`#00FF00` — use whenever outfit/hair has ZERO green)**:
  ```text
  isolated on a solid flat pure #00FF00 chroma green background, uniform flat background color, zero cast shadows on background, zero furniture or props outside character, no text, no watermark
  ```
- **Alternate Magenta Chroma (`#FF00FF` — use ONLY if outfit contains green/mint/teal)**:
  ```text
  isolated on a solid flat pure #FF00FF chroma magenta background, uniform flat background color, zero cast shadows on background, no text, no watermark
  ```

---

## 5. Tested Generation Log (Updated Batch-by-Batch Starting Phase 1A)

| Batch / Phase | Prompt ID | Outcome | Notes |
| :--- | :--- | :--- | :--- |
| `P0 / P0.5` | *(None — zero heroine art generated before P1A gate)* | N/A | Prompt composer & saboteur linter verified via Vitest (`tests/fabricPrompt.test.ts`). |
