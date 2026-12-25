# Stick3D — Stainless Steel Discovery

This episode is being prepared with the Stick3D-Pack-v5 production rules.

## Locked episode brief
- Subject: Harry Brearley's development of stainless steel, Sheffield, 1912–1913.
- Narration: approved Indonesian script in `script.txt`.
- Target: vertical 9:16, 720×1280, 30 fps, approximately 60 seconds.
- Vsub base URL: `https://api.vsub.io`.
- TTS endpoint: `POST /v1/text-to-speech`.
- Default voice ID: `15CVCzDByBinCIoCblXo` (verify against the workspace voice list before production).

## Generate narration
1. Add a repository Actions secret named `VSUB_API_KEY`. Do not commit the token or paste it into source files.
2. Open Actions → **Stick3D — Vsub Narration** → Run workflow.
3. Download the `stick3d-vsub-narration` artifact.

The workflow is manual so it will not spend Vsub credits unexpectedly.

## Render status
This workflow currently prepares and stores the narration only. The Stick3D-Pack-v5 engine source and episode-specific 3D scene still need to be added to this repository before the MP4 render workflow can run. The existing Lemo Opuscar workflow is intentionally untouched.
