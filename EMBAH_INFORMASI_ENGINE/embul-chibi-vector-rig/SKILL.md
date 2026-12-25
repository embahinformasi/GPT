---
name: embul-chibi-vector-rig
version: v31-living-world
description: Active character-rig and render standard for EMBAH INFORMASI / Desa Konoha.
---

# Embul Chibi Vector Rig — v31 Living World

This is the active character and render standard for EMBAH INFORMASI. Treat the supplied v31 archive as the authoritative source for complete implementation files and exact production details.

## Active engine
- Use `engine_v4/scene3d.js`, `engine_v4/chibi_rig.js`, `engine_v4/scene_config.example.json`, `engine_v4/scene_logic.js`, `engine_v4/living_world.js`, `engine_v4/plate_helpers.js`, and `engine_v4/validate_scene.py`.
- Do not use legacy `engine_template/scene3d.js`, `art.js`, old `CAMERA_GUIDE.md`, or static 16:9 plates.
- Character source is the bundled `chibi_rig.js`; preserve the locked 25-character catalog and approved designs.

## Character animation
- Use articulated poses, natural rounded hands, 8-direction views, phoneme mouth shapes, deterministic blinking/saccades, wind drag, secondary motion and grounded contact shadows.
- Do not fake 3D turns by flattening/scaling a 2D sprite or rigidly tilting the character.
- Walking actors must use walking poses and path-aligned views; no coordinate-wrap teleporting.
- Sort actors, animals and vehicles by foot position (`footY`), not sprite center.
- Keep character scale and atmospheric treatment consistent with distance to the horizon.

## Scene construction and QA
1. Build layered paper-cut Far BG, Midground and Foreground with no characters on the base plates.
2. Match each generated plate's native aspect ratio to the output (9:16 or 16:9).
3. Derive walkable areas, solid colliders, gate zones and occlusion/depth maps from the final background.
4. Spawn characters and living-world activity only after spatial maps are locked.
5. Validate scene motion before Chromium rendering; inspect debug overlays/contact sheets before final rendering.
6. Maintain wardrobe/status, screen direction, time-of-day/light direction and anti-strobing continuity.

## Camera, motion and audio
- Prefer steady medium/group shots (4–6 seconds) with gentle pans/push-ins only at story beats.
- Use anticipation, action, overshoot and settle; impact shake must reset every frame.
- Use varied location-specific Foley and ambient sound; final master target is -14 LUFS.
- Compute frame count dynamically from duration at 30 fps. Render chunks/final output in temporary storage and use one Chromium worker per chunk.

## World and story continuity
- World name is **Desa Konoha**.
- Embul and Igit remain recurring leads; rotate supporting characters.
- Dudut addresses older children as “Kak Embul” / “Kak Igit”.
- Dower is one character with orange and green outfit variants; call him “Dower” / “Bang Dower” (spoken text convention: “Doweer'”).
- Follow the complete workflow, village master bible and episode history supplied in the v31 archive. Where this summary is abbreviated, the full source files take precedence.
