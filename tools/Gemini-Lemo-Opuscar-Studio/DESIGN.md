# Gemini Lemo Opuscar Studio — Design & MVP Notes

## Goal
A Windows desktop controller for Gemini Web Task Mode. Gemini's managed Task VM performs the work and image generation; Windows does not render images locally.

## User-approved configuration
- Access: Google account sign-in through Gemini Web.
- Execution: Gemini Web Task Mode / Agent.
- Skill sources: Lemo Opuscar repository plus user-supplied supplementary Skills and references.
- Deliverable: Windows EXE.
- Browser automation: Playwright using a dedicated persistent browser profile.
- Local storage: project settings, selected Skill paths, prompt brief, activity log.
- Cloud execution: Gemini Task Mode VM.

## Important platform boundary
Google's Task Mode VM is managed by Google. This desktop app can submit instructions and attachments through the visible Gemini Web interface, but there is no supported public API in this project for direct filesystem or process control inside the private Task VM. The user must enable Task mode, complete sign-in, and approve any requested actions. Output verification must use files and status visible in the Gemini task thread.

## MVP workflow
1. Launch a dedicated Chrome/Chromium profile (never the user's normal Chrome profile).
2. User signs in manually with Google.
3. User confirms Task mode is selected.
4. User selects the Lemo Opuscar Skill folder/ZIP and any supplementary Skill/reference files.
5. App builds a fixed production brief with character/style/scene/aspect consistency locks.
6. App attaches the selected files and submits the brief through Gemini Web.
7. User monitors the Task thread and handles any approval/takeover prompts.
8. User downloads final files from Gemini's task output; app records local task metadata.

## Safety and reliability
- Never request or store Google passwords, cookies, recovery codes, or tokens.
- Never bypass CAPTCHA, sign-in, approval, quota, or safety prompts.
- Use a dedicated persistent browser profile.
- Treat DOM selectors as changeable; report submission uncertainty instead of claiming success.
- Do not claim a render exists until Gemini's task output exposes a real file.
- Preserve the user's Skill and references as source material; do not invent missing Skill instructions.

## Source bundle
The initial Windows MVP source is packaged separately as `Gemini-Lemo-Opuscar-Studio-source.zip`. It includes a PySide6 desktop UI, Playwright controller, prompt builder, install/run scripts, and a PyInstaller build script. Build the Windows executable on Windows using `build.bat`.
