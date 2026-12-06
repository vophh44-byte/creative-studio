# Creative Studio — Product Architecture & Delivery Roadmap

## Product direction
Creative Studio is a local-first, modular browser creative suite. Each studio owns its editing workflow while sharing a common launcher, privacy model, project conventions, error reporting and export patterns.

## Current studio inventory

| Studio | Current baseline | Next implementation |
|---|---|---|
| Photo | Existing canvas-based photo editor | Validate original-source export fidelity, robust layers/history, crop correctness, browser regression tests |
| Video | Browser preview and FFmpeg.wasm clip trimming/export | Timeline model, multi-clip editing, transitions, captions, audio tracks, proxy/low-memory mode |
| Audio | Browser playback, trim range, WAV export, IndexedDB projects | Real waveform peaks, non-destructive effects, fade, multi-clip timeline, MP3 export where licensing/encoding permits |
| Voice | Microphone recording and WebM download | Recording library, trim, noise processing, format compatibility |
| Graphic Design | Canvas 2D layer editor, three starter templates, draggable text/shape layers, layer ordering/visibility, colour and size controls, canvas alignment, image placement and PNG export | Resize/rotate handles, multi-page projects, local save/reopen, SVG/PDF export and browser regression tests |
| PDF | Local PDF preview, browser print and original download | Page thumbnails, reorder, rotate, merge, split, annotate, compress and export |

## Shared platform systems
1. **Project model:** versioned JSON documents with explicit studio type and schema version.
2. **Local persistence:** IndexedDB with quota-aware saves, autosave status and recovery.
3. **Cloud sync:** optional Supabase authentication and private storage; local editing must work without sign-in.
4. **History:** command-based undo/redo with bounded memory and serialisable project state.
5. **Import validation:** file type, size, dimensions, decode errors and resource limits.
6. **Rendering:** preview quality separated from export quality; export must render from source assets, not upscale a reduced preview.
7. **Error handling:** actionable user messages, diagnostic IDs, safe fallbacks and no silent data loss.
8. **Accessibility:** keyboard support, labels, focus visibility and usable contrast.
9. **Performance:** lazy-load heavy engines, use workers where practical, offer low-memory settings and release object URLs/decoded buffers.
10. **Quality gates:** lint, TypeScript/production build, unit tests for pure logic, and browser smoke tests for import/edit/undo/save/export.

## Technology decisions
- Keep Next.js, React and TypeScript already in the repository.
- Use Canvas 2D for lightweight photo rendering and the first Graphic Design canvas.
- Evaluate Konva/React-Konva for a future object/layer-based design surface only after validating bundle size and compatibility.
- Use FFmpeg.wasm only for supported browser media tasks; provide file-size limits and clear memory warnings.
- Use Web Audio API for audio processing; use WaveSurfer only if waveform interaction warrants its bundle cost.
- Use PDF.js for PDF rendering and pdf-lib for page operations after dependency, licensing, bundle and browser compatibility review.
- Keep Supabase optional for account and cloud project features; IndexedDB remains the offline/local foundation.

## Delivery order
### Phase 1 — Reliability
- Resolve Photo Studio runtime errors and checkerboard/layout regressions.
- Validate crop, draw, text, filters, undo/redo, reset and export with real images.
- Ensure exports use original-resolution source data where supported.
- Add browser-level smoke tests.

### Phase 2 — Complete the new studio foundations
- Expand Graphic Design with selectable, movable, resizable layers and templates.
- Expand PDF Studio from preview/print to page operations and annotation.
- Add project save/reopen to both studios.

### Phase 3 — Media timelines
- Build audio and video timeline primitives, clip models, waveform/proxy previews and non-destructive edits.

### Phase 4 — Shared project and cloud platform
- Standardise project schema, autosave, restore, cloud sync, account settings and storage controls.

### Phase 5 — Release readiness
- Test Chrome, Firefox and Edge; desktop and mobile layouts; large and malformed files; low-memory devices; export integrity; privacy and accessibility.

## Honest feature-status policy
A feature is labelled available only after its core interaction and export path work. A successful CI build proves installation, lint and compilation; it does not prove browser runtime behavior or media output correctness. Keep planned features visibly distinct from working features.
