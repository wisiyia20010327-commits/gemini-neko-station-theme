# Local Theme Hooks

This folder contains the 100% local Node.js hooks invoked by Antigravity on `PreInvocation` and `Stop` events (`hooks.json`):

- `model-watcher.mjs`: Tracks the active model and any active subagents, swaps the 4K observation hall background state, and writes updated SVG scene & aurora scrim overlays.
- `render-overlay.mjs`: Pure SVG generator for the Gemini Spectrum-Shift cards, live-cam vessel, subagent data-link arcs, and reading column scrim.
- `scene_bg.json`, `seat_portraits.json`, `crew_avatars.json`, `google_sans.json`: Bundled offline assets used by `render-overlay.mjs` (zero network requests).

At runtime, `state.json` and `events.jsonl` are generated locally in this folder and ignored by Git.
