# Episode 005 — Rahasia Jok Motor & Kertas Angka 17!
**Series:** EMBAH INFORMASI — Embul Pop-Up Book Series  
**Continuity:** Lanjutan Episode 5, Opsi B  
**Engine target:** MASTER ENGINE v31 — Living World / `engine_v4`  
**Output:** 9:16, 1080×1920, 30 fps, H.264 MP4

## Canonical story
Use the user-provided script as the authoritative dialogue and story source. Preserve its ending: the green scooter was accidentally pushed by someone who mistook it for a friend's scooter; Dower had forgotten to lock the steering. The black cloth bundle contains a rain jacket and a coffee thermos. It is not a ghost or theft.

## Cast in this episode
- Embul — protagonist; approved pink outfit and twin ponytails.
- Igit — Embul's friend; approved red sporty jacket design.
- Dower — courier; speaker label remains `Dower`, spoken name is “Bang Doweer'”.
- Ibu Inah — Igit's mother.
- Ibu Anti — owner of Warung Ibu Anti.
- Mimi — aunt of Embul and Dudut.
- Mas Icin — fisherman.

## Scene order
1. **Gang rumah Ibu Inah:** opening narration; Dower opens the scooter seat; Embul and Igit find the wet receipt and fish-feed wrapper; Ibu Inah notices the matching number 17; Dower admits he may have forgotten to lock the steering; Mas Icin explains number 17 is an order number for the fish pond.
2. **Warung Ibu Anti:** the group goes to the warung; Ibu Anti confirms Dower bought phone credit and mentions a customer carrying a black cloth bundle; Mimi remembers seeing that person enter the back garden.
3. **Walk to fish pond:** page-turn transition and a calm village walk; maintain screen direction and afternoon continuity.
4. **Fish pond:** reveal the wet black cloth and note; Igit reads the apology; Embul explains the mix-up; Dower reacts with embarrassment; Ibu Inah closes the mystery; narrator delivers the CTA.

## Audio policy
Use the eight user-supplied MP3s unchanged as source performances. Do not regenerate TTS or alter voice identity. Trim only silence at clip boundaries when assembling; do not cut spoken words. Build dialogue clips in the script's exact speaker order and add the specified SFX/page-turns between dialogue beats. Lip-sync must be driven by each original clip.

## Audio assets
See `audio_manifest.json`. Measured source durations total **138.344 seconds (2:18.344)** before SFX, transitions, and final mix. This is the sum of the eight separate source files, not the final assembled runtime. Final runtime must be measured after interleaving clips according to the script.

## Background-first gate (must complete before character placement)
Create and approve three clean 9:16 background plates with no characters:
- BG-01: Gang rumah Ibu Inah, green scooter may be a static prop in the environment.
- BG-02: Warung Ibu Anti exterior/interior frontage.
- BG-03: Fish pond, wooden bench, and surrounding village greenery.

After each plate is locked, derive and QA: `WALKABLE_AREA`, `SOLID_COLLIDERS`, `GATE_ZONES`, `OCCLUSION_MASK / DEPTH_Y`, `baseY`, and `footY` sorting. Do not invent coordinates before the actual plates are finalized.

## Camera and animation
- Anti-Dizzy Steady Camera; hold group/medium shots 4–6 seconds where the action permits.
- Gentle pans/push-ins only for discoveries and the reveal.
- Character motion must use the v31 rig and `engine_v4/scene_logic.js`; no teleporting or sliding.
- Lip-sync: original voice clip drives the active speaker; preserve natural pauses.
- Keep prop continuity: green scooter, key, wet receipt, fish-feed wrapper, black cloth, rain jacket, coffee thermos, apology note.
- Keep the same afternoon light and shadow direction across all locations.

## Required QA before final render
1. Validate every actor/pose/expression and waypoint against the locked spatial maps.
2. Produce debug contact sheets with spatial overlays; inspect silhouette and prop readability.
3. Confirm all eight voice files are present and correctly assigned.
4. Check dialogue order, SFX, page-turn transitions, and final duration.
5. Mix/master to approximately -14 LUFS; render at 30 fps with dynamic frame count.
6. Render final MP4 only after the contact sheet and audio sync pass.

## Current status
- Script: supplied by user; authoritative.
- Eight character/narrator MP3s: received and duration-checked.
- Story beats: mapped to four scenes.
- Background plates and spatial maps: **not yet finalized**.
- Exact dialogue clip timestamps: **not yet measured/interleaved**.
- Full render: **not started**.
