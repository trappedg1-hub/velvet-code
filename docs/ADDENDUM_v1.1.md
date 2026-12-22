# ADDENDUM v1.1 — overrides conflicting parts of MASTER_BRIEF
(Saved as `/docs/ADDENDUM_v1.1.md` and merged into `/docs/MASTER_BRIEF.md`. Where they conflict, this addendum wins.)

## A. WHAT CHANGES
1. Section 2 "Heroine canon (draft)" is NOT locked. The name, hair, eyes, outfit palette and accessory
   listed there were only an example. YOU design the heroine and the art style; I approve.
2. Setting is grounded: she is an ordinary, beginner, NOT rich streamer.
3. Phase 1 is split into 1A / 1B / 1C with approval gates (see section E).
Everything in section 1 (HARD CONTENT RULES) stays unchanged and applies to every concept you propose.

## B. SETTING: "ORDINARY GIRL, FIRST STREAMS, NO MONEY"
- She is a regular adult (23) with a normal life: part-time job or freelance gigs, rented tiny room/studio flat,
  limited budget, a bit lonely, loves games/anime. Not an idol, not a rich influencer, no luxury.
- Starting gear is cheap and a bit funny: cracked-lens old webcam, secondhand laptop with loud fans,
  a desk lamp instead of a ring light, headphones with taped cable, instant noodles, a cardboard backdrop,
  a thin wall (neighbor knocks gag), unpaid-rent reminders, electricity bill gag.
- Motivation (meta-goal bar on the Stream screen): "Rent this month", then "New webcam",
  then "Move to a better flat". Financial pressure is only background motivation and comedy.
  Chat NEVER exploits it and never coerces her: she always chooses herself (section 1 still applies).
- Room/background evolution by stage stays MODEST and believable:
  S1 messy corner of a tiny rented room, bare essentials →
  S2 tidier, a ring light and a second-hand mic arm, some posters →
  S3 a decorated cozy streaming nook, LED strips, fairy lights, handmade props →
  S4 a small but proper home studio (still her own flat, just a nicer one, neon sign, better camera) →
  S5 she moved into a bright, stylish but still normal apartment she EARNED, with a pro corner.
  No mansions, no yachts, no luxury cars. The progression story is "from broke to comfortable", not "to rich".
- Upgrade names and descriptions (section 4.6) must match this tone: "Used webcam", "Duct-tape the mic stand",
  "Thrift-store cosplay", "Handmade cat-ear headband", "Pay off the monthly internet plan", etc.
  Wardrobe: thrift/budget/handmade/ordered-online first, nicer pieces later.
  Cosplay costumes are cheap-and-cute at first (comedic seams, "Made in 3 hours").
- Chat avatars and recurring chatters stay as in section 4.4, but make them feel like a small community that grows with her.

## C. HEROINE DESIGN BRIEF (you propose, I approve)
Constraints for ALL candidates:
- Adult woman, 23, mature face and proportions, NO childlike traits, NO school-style looks.
- Looks like a relatable normal girl who got into streaming, not a glamorous model.
  Cute and attractive, with a memorable silhouette.
- Design for CONSISTENCY across 100+ generations: max 4–5 strong identity features
  (e.g. one distinctive hair shape/color, one eye feature, one signature accessory, one small mark).
  Avoid complicated patterns, tiny details, asymmetry that the generator will not reproduce.
- Must work in all stages: from hoodie/pajamas to bold outfits, and in 5 emotional modes:
  shy / flustered / teasing / confident / shameless-delighted.
- Provide for each candidate: name + streamer nickname (fictional), 3-line backstory consistent with section B,
  personality arc across the 5 stages, color palette (hex), identity block (the verbatim text for prompts),
  one-line "why this will stay consistent in generation".
- Give 3 DIFFERENT candidates (different hair color/length, vibe, accessory). Not three variations of one.

## D. ART STYLE BRIEF (you propose, I approve)
- Propose 3 style directions inside "anime / manhwa / manga" for an adult-audience ecchi comedy clicker, e.g.:
  (1) polished webtoon/manhwa with soft cel shading and glossy highlights;
  (2) cleaner classic anime/manga look with bold lineart and halftone accents;
  (3) a hybrid of your choice. Name the one you recommend and why (consistency, file size, speed of generation).
- For each style define: STYLE PREFIX (verbatim prompt text), line weight, shading, palette mood,
  how backgrounds and UI should match, and how it will look at phone size.
- Test every style on the SAME simple subject (one candidate heroine, bust-up, neutral pose, hoodie, plain chroma background)
  so the comparison is fair.

## E. PHASE 1 REPLACEMENT (3 gates, STOP at each)
### 1A — Heroine concepts
- Create `/docs/character_candidates.md` with the 3 candidates (section C).
- Generate for each candidate: 1 full-body front image + 1 bust-up face image (same style prefix, hoodie outfit,
  chroma-green background). Contact sheet to me.
- STOP. I choose a candidate (or ask to mix features / regenerate).
### 1B — Style lock
- Using the chosen heroine, generate the 3 style tests (section D). Contact sheet.
- STOP. I choose a style. Lock STYLE PREFIX and IDENTITY BLOCK in `/docs/character_bible.md`.
### 1C — Canon package
- Reference sheet (front / 3-4 / side / back), expression sheet (8 faces), color palette,
  and 3 outfits for Stage 1–2 (cozy hoodie/pajamas; casual home clothes; "thrift-store" cosplay-lite).
- Mark the best images as CANON in `/assets_source/canon/`.
- STOP for final approval. No mass production before this.
At each gate: report what the image generator can/cannot do (reference input, edit, seeds),
note any refused prompts, and list the exact prompts used.

## F. CONSISTENCY RULES FOR ALL LATER GENERATION
- Every prompt = STYLE PREFIX + IDENTITY BLOCK (verbatim) + OUTFIT + POSE + EXPRESSION + CAMERA + BACKGROUND.
  Always attach the canon reference if the tool allows it.
- Generate in batches of 4–6 variations; keep the most on-model, discard drift (hair color, eye shape, proportions, age look).
- Prefer overlays/edits over full re-generation for expressions, blush, sweat, hearts.
- Re-check every batch against section 1 (adult look!). If a result looks too young, discard it.
- Update `asset_manifest.json` after each batch (prompt, status, file, notes).

## G. FIRST ACTION (replaces section 14 if Phase 0 is not yet done)
Continue Phase 0 as planned. Do NOT generate any heroine art until I approve starting 1A.
When Phase 0 is done, report and propose the timeline for 1A–1C.
