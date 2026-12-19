# Miniatur Jakarta — Tilt-Shift Render

Starter project for a vertical miniature-city traffic explainer, rendered with Playwright and FFmpeg in GitHub Actions.

## Render in GitHub

1. Open **Actions** in this repository.
2. Select **Render Miniatur Jakarta**.
3. Choose the duration (default 15 seconds) and click **Run workflow**.
4. Open the completed run and download the `jakarta-miniature-video` artifact.

The workflow is manual by default so it does not spend Actions minutes unexpectedly.

## Render locally

Requirements: Node.js 20+, FFmpeg.

```bash
npm install
npx playwright install chromium
npm run render
```

Output: `output/jakarta-miniature.mp4`.

## Settings

- Default canvas: 1080 × 1920 (9:16)
- Frame rate: 24 fps
- Default duration: 15 seconds
- Edit the scene in `src/scene.html`.
- Edit camera movement, traffic motion and captions in `src/scene.js`.

This is an initial visual prototype, not a finished factual documentary. Add verified narration, source cards and final editorial timing before publishing.
