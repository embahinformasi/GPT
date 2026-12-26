# Lemo Opuscar Paper Pop-up — Ciby Character Swap

This package adds an original cut-paper character named **Ciby** as a visual replacement for Pip in the official Paper Pop-up demo.

## What changes
- Pip's front and back artwork become Ciby.
- Pip's pose redraw and character canvas use Ciby's original artwork.
- The book-cover portrait uses Ciby.
- On-screen story text changes the name Pip to Ciby.

## What stays unchanged
- The official demo's 133-second timeline, 1920×1080 framing and 60 fps target.
- Camera choreography, page turns, pop-up hinges, sets, desk, book, props, lights and post-processing.
- Crumple and Fold, including their models and animation.
- Pip's original choreography is retained as the protagonist's movement timing, now applied to Ciby.

## Ciby design
Ciby is a small paper adventurer with a warm coral folded hood, cream face, teal coat, golden scarf, stitched patch and a small paper backpack. The drawing uses the same Canvas2D cut-paper pipeline as the demo: ink contour, shaded paper layers, off-white cut border, cardboard edge and paper grain. It deliberately avoids a glossy 3D/cartoon look.

## Apply to the official source

1. Clone the official style repository: https://github.com/lemomo-ai/lemo-opuscar
2. Clone this project repository and check out branch `feature/lemo-paper-popup-ciby`.
3. From the **lemo-opuscar repository root**, run the patch script, passing the path to this package's `apply-ciby-patch.mjs` file:

   ```powershell
   node "C:\path\to\GPT\render\lemo-opuscar\paper-popup-ciby\apply-ciby-patch.mjs" "styles/paper-popup/demo"
   ```

4. Run the original demo's documented asset preparation and render commands from `styles/paper-popup/demo`. The renderer and its dependencies are those of the upstream project; this package does not bundle third-party assets or binaries.

The patch script makes a copy of `ciby-character.js` into the demo folder and updates only the protagonist artwork hooks, cover portrait and visible story text. Keep a clean clone or commit your source before applying it.

## Voice track note

The original pre-rendered voice WAV files still say “Pip”. The patch changes on-screen text, not the recorded audio. To have the narrator say “Ciby”, regenerate the corresponding narration WAVs with the demo's Kokoro TTS pipeline and re-run its audio mix. All timing cues remain unchanged; the replacement name is similar in length, but verify subtitle/audio sync after regeneration.

## Attribution and rights

This is a character-swap adaptation, not a claim of authorship over the upstream demo. Retain the upstream `CREDITS` and its third-party attributions, including Kevin MacLeod's CC BY 4.0 music and Poly Haven's CC0 assets. The Ciby character artwork in this folder is original to this adaptation. Review the upstream repository's license before redistributing a rendered remake or modified upstream source.

## Validation status

The character module and patch script are committed to this project branch. A complete 133-second MP4 has **not** been rendered or validated in this cloud session; rendering must be run in the local Lemo Opuscar environment with the upstream assets and dependencies installed.
