# EP005 — Current Build Gate / Blockers

Checked against the live GitHub repository on 2026-12-25.

## Present in GitHub
- Episode production plan, scene-map draft, audio manifest.
- Audio pause analysis generated from the eight supplied MP3 files.
- Background plate specifications.
- Character rig SKILL.md and engine overview README.

## Not present / not yet delivered
- `EMBAH_INFORMASI_ENGINE/engine_v4/` is not present in the repository (the directory lookup returned 404).
- The eight MP3 binaries are attached to the ChatGPT conversation but are not committed in this episode folder.
- BG-01 is only a generated visual reference in the conversation; BG-02 and BG-03 have not been generated and approved as clean plates.
- No plate-derived walkable polygons, colliders, gate zones, occlusion/depth-Y maps, or grounded actor coordinates have been finalized.
- The pause detector reports candidate silence windows only; it does not identify dialogue words or prove exact line boundaries.

## Do not start final rendering until
1. Upload the complete original `engine_v4/` implementation from the v31 archive to this repository.
2. Commit the eight MP3 source files into this episode's `audio/` directory (or make them available to the render runner).
3. Generate and approve clean BG-01, BG-02, BG-03 plates at 9:16.
4. Derive spatial maps from those actual approved plates.
5. Audition and map each pause-delimited clip to the script line, then build the interleaved dialogue timeline.
6. Run the v31 scene validator and inspect contact sheets.

## Safety against false completion
A storyboard, poster, asset specification, or scene-map draft is not a rendered video. Do not label the episode rendered or production-ready until the final MP4 exists and passes QA.
