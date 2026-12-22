# ADDENDUM v1.2 — FOOT-FOCUS FAN-SERVICE + WEBCAM POV
(Saved as `/docs/ADDENDUM_v1.2.md`, merged into `/docs/MASTER_BRIEF.md`. Section 1 HARD CONTENT RULES still apply to everything below.)

## A. SCOPE
Add a "feet & webcam POV" content line as a major fan-service pillar:
- She shows her feet/legs to the viewers, pokes the webcam lens with her foot/finger, wiggles toes,
  puts feet up on the desk toward the camera, plays with socks/thigh-highs/slippers, etc.
- A dedicated WEBCAM POV mode: the player sees what the viewers see — the image from the webcam.
Content level stays ECCHI / SUGGESTIVE / COMEDIC.
Allowed: socks, stockings, thigh-highs, slippers, barefoot, painted nails, anklets, toe wiggle, sole toward camera,
foot "boop" on the lens, foot on the desk, feet-up lounging, tickle gag, foot-care/pedicure streams.
NOT allowed: any sexual act or sexual contact involving feet, any explicit genitalia/nudity, any bodily fluids,
any degradation/coercion. She always initiates or consents and keeps her agency. Keep the tone cute and funny.
Adult look everywhere: adult proportions, adult feet (not childlike/small-child look).

## B. WEBCAM POV MODE ("VIEWER CAM")
### B1. Camera views (switchable in the Stream screen, with a toggle button and auto-switch on events)
1. ROOM CAM (default): third-person view of the heroine in her room.
2. WEBCAM POV: the exact stream image seen by viewers. Rendered through a "cheap webcam" filter:
   slight fisheye/vignette, low-res softness, noise, auto-exposure flicker, a red REC dot, "LIVE" badge,
   viewer count overlay, chat bubbles floating over the picture, StreamNest-style overlay frame.
   The filter quality improves with Gear upgrades (480p grainy + cracked lens → 720p → 1080p crisp → pro cam with bokeh).
3. (Optional P2) DESK/FLOOR CAM: low angle camera for feet-up scenes.
### B2. POV interactions
- LENS POKE: tapping the lens area = her foot/finger "boops" the camera:
  screen shake, lens-smudge overlay that fades, "BOOP!" onomatopoeia, coin burst. Streak of pokes = combo,
  crit = "TOE-TAL SUPER CHAT!" gag banner.
- LEAN-IN: she leans toward the camera (face/eyes fill the frame), checks the chat, reads donations out loud, whispers lines.
- FEET-UP SHOT: she puts her feet on the desk in front of the camera; soles/toes toward the lens; toe wiggle animation.
- CAMERA ACCIDENTS (comedy events): she knocks the camera, it tilts, falls, rotates 90°, autofocus hunts, lens gets smudged,
  she wipes it with a sleeve, cracked lens gag (ties to the starting gear).
- Shyness link: at high Shyness she hides her feet in big socks/under the desk, pokes the lens with one tentative finger and
  immediately retreats, blush shows at frame edge. At low Shyness she lounges, wiggles her toes at chat on her own,
  taps the lens teasingly and winks ("you like that, huh~?").
### B3. POV visual layers (cheap to produce)
Composite in code: (1) base POV image of the heroine from the viewer's viewpoint, (2) foot/hand foreground sprite
scaling in toward the lens (perspective fake with scale + blur), (3) lens overlays: smudge, crack, fingerprints,
dust, glare, (4) UI overlays: REC/LIVE/chat bubbles, (5) filter (noise, vignette, chromatic aberration, scanlines) via shader/CSS/canvas.

## C. FOOT CONTENT SYSTEM
### C1. Footwear/legwear collection (part of Wardrobe, collectible)
Budget → better, matching the "ordinary girl" setting:
mismatched socks with holes (comic) → cheap striped socks → fluffy slippers → cat-paw socks → white ankle socks →
knee-highs → thigh-highs → fishnets/stockings (adult, tasteful) → anklets → painted-nail looks (nail color unlocks) →
barefoot with pedicure. Each item: stage unlock, price, passive bonus, and a "Foot Appeal" stat.
### C2. New stat: FOOT APPEAL (or "Toe-tal Charm")
Increases tip chance specifically on feet-related dares and lens pokes. Upgraded via Charm category:
pedicure, foot cream, nail polish colors, anklets, socks collection.
### C3. Dares (extend the 60+ dares with at least 20 foot/POV dares across tiers)
- Cute: show your cute socks; wiggle your toes; "foot wave" to the camera.
- Teasing: feet up on the desk while reading chat; poke the cam with your toes; take off one slipper;
  "guess the sock pattern" mini-game.
- Spicy (ecchi): thigh-highs/stockings reveal with a cheeky wink; sole toward camera with a teasing smile;
  nail-painting stream with feet close to the camera; "foot massage tutorial" (self-care, comedic).
- Bold (suggestive max): confident feet-up pose, playful toe-tease at the lens, "boop the viewers" ritual.
Everything within section 1 and section A of this addendum.
### C4. Recurring chatter: "FootNoisseur" (name it with a fictional funny nickname)
A harmless, polite, hilariously over-the-top "foot enthusiast" regular who sends huge donations with absurd compliments.
Perk: boosts Foot Appeal dares payouts. He is respectful: chat stays funny, never vulgar, never pressures her.
### C5. Mini-games
- "Sock Sort": quick match-3-like or memory game to find socks pairs before the stream starts.
- "Boop Rush": timed lens-poke rhythm game during Hype Mode.
- "Pedicure Time": drag-and-drop painting nails (adult stylized feet, 5 toes!) for a Foot Appeal buff.
### C6. Story beats
Add at least one cutscene per stage about feet/POV, with comedy:
S1 she accidentally sticks her foot in the frame, panics. S2 first accepted "show your socks" dare.
S3 feet-up chill stream, first toe wiggle. S4 she runs a "Foot Appeal" themed stream deliberately.
S5 the flip: she pokes the lens first, teases, and enjoys being the one in control of the camera.

## D. IMAGE GENERATION SPECIFICS FOR FEET/POV
Anatomy of feet and foreshortening is where generators fail. Rules:
1. SOCKS/STOCKINGS FIRST (easier and safer), bare feet later in P1/P2 once a prompt recipe works.
2. Prompt recipe additions: "adult woman's feet, anatomically correct, exactly five toes on each foot,
   natural proportions, well-drawn toes, clean lineart" + camera phrases:
   "low angle", "POV from webcam", "foreshortening, foot close to camera lens, sole facing viewer",
   "feet on desk in foreground, face in background", "webcam selfie angle, slightly fisheye".
   Negative: "extra toes, missing toes, fused toes, deformed feet, mangled feet, extra limbs, bad anatomy, child's feet".
3. Prefer separate generations: (a) the heroine upper body in POV framing, (b) a foot/leg FOREGROUND sprite
   on chroma background, composed in code. This reduces anatomy errors and allows animation (scale-in, toe wiggle via 2 frames).
4. Build a small FOOT KIT per legwear item: foot front-sole view, foot top view, foot side view, 2 toe-wiggle frames.
   Check every image for exactly 5 toes; discard otherwise.
5. POV set per stage (P0: 4, P1: 12, P2: 30+): lean-in face, feet-up on desk, lens poke, finger-poke, wave, wink-through-lens,
   camera knocked over, smudged lens.
6. Add all POV and foot assets to `asset_manifest.json` with tags: `"pov"`, `"feet"`, `"foreground"`, `"lens_overlay"`.
7. If a prompt is refused, do not bypass the filter: soften (socks instead of bare, side angle instead of sole close-up), log as `"refused"`, continue.
8. Lens overlays (smudge, cracks, fingerprints, glare, dust, REC frame) are made as separate transparent PNG/WebP or procedurally in code.

## E. PHASE IMPACT
- P1A/1B/1C: include in the canon package: a FOOT/LEG REFERENCE (front, top, side, sole view, socks variant),
  and 1 "webcam POV" test image per candidate/style. Foot anatomy consistency is an approval criterion.
- P2: implement view switch ROOM CAM / WEBCAM POV with the filter and LENS POKE tap mechanic on placeholders.
- P3: foot/POV dares, Foot Appeal stat, FootNoisseur chatter, camera accident events, shyness reactions.
- P4: mini-games, foot-related cutscenes, collection of legwear in Wardrobe/Gallery.
- P5: mass production of the FOOT KIT and POV sets.
- Add to Settings: toggle "Foot content" ON/OFF (default ON) that hides foot dares, foot wardrobe and POV foot scenes.
