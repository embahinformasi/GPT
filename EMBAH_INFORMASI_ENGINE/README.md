# EMBAH INFORMASI — Living World Render Engine v31

This folder is the canonical home in this repository for the Embul Pop-up Book / Desa Konoha render workflow.

## Source package
Uploaded source archive: `embul_popup_MASTER_ENGINE_v31_LIVING_WORLD.zip`.

## Package contents
- `ATURAN_WORKFLOW_CERITAEMBUL_LENGKAP.md` — production/story workflow.
- `PETA_DAN_MASTER_BIBLE_DESA_KONOHA.md` — locked village world bible and plate catalogue.
- `RIWAYAT_EPISODE_EMBAH_INFORMASI.md` — episode continuity history.
- `embul-chibi-vector-rig/SKILL.md` and `chibi_rig.js` — character rig skill.
- `engine_v4/` — Three.js/Canvas2D hybrid render engine, living-world simulation, audio builder, scene logic and validation.

## Active engine direction
Use `engine_v4/` as the only active render engine. Do not revive the legacy `engine_template/scene3d.js`, `art.js`, old `CAMERA_GUIDE.md`, or static 16:9 plate bank.

For every episode, create 1–3 background plates at the exact output aspect ratio (9:16 or 16:9), then derive walkable areas, colliders, gate zones and occlusion/depth maps from those plates before placing/animating characters.

## Production invariants
- World name: **Desa Konoha**.
- Embul and Igit are the recurring leads; rotate supporting cast.
- Keep the approved 25-character catalog and Dower's two outfits as one character.
- Hybrid layered paper-cut backgrounds + animated characters/props/living-world activity.
- 30 fps; dynamic frame count from timeline duration; render chunks in temporary storage.
- Run scene validation before Chromium rendering; inspect QA contact sheets before final MP4.
- Keep camera motion steady and readable; preserve foot-ground contact, footY sorting, perspective scale and screen-direction/time/weather continuity.
- Master audio target: -14 LUFS.

## Important
This repository README records the v31 installation target and operating rules. The full original archive should remain the source of truth for the engine implementation files; do not replace bundled source files with approximations.
