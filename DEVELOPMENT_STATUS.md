# Development status

## Current application

- Separate landing page and dedicated Photo, Video, Audio and Voice workspaces.
- Responsive browser-first interface with local media processing.
- Photo Studio: adjustments, crop presets, filters, drawing, text overlays, undo/redo, PNG/JPG export, IndexedDB save/reopen/delete, and optional Supabase cloud backup.
- Video Studio: local preview, in/out selection and browser-side MP4 export using single-thread FFmpeg WebAssembly.
- Audio Studio: local preview, volume, trim, WAV export and IndexedDB save/reopen/delete.
- Voice Studio: microphone recording, pause/resume, playback and WebM download.
- Supabase email/password authentication, private project table and private media bucket are configured.

## Cloud integration status

- Connected Supabase project: `qcvxfpyquuxopefkvpmh`.
- Browser client uses the project's publishable key only. No service-role key is included in the app.
- `creative_projects` has Row Level Security policies scoped to the authenticated owner.
- `creative-media` is a private bucket with owner-folder storage policies and a 50 MB per-file limit.
- Photo Studio can upload a project backup after the user signs in.
- Video, Audio and Voice cloud backup are not implemented.
- A cloud project library/restore interface is not implemented.
- Sign-up/sign-in and upload flows still require end-to-end testing with a real account.

## Performance and safety

- Photo imports are limited to 40 megapixels; the live editing preview canvas is capped at about 3 megapixels and a 2048-pixel longest edge to reduce memory pressure. Photo exports now re-render the current crop, transforms, adjustments, filters, drawing strokes and text from the original decoded image at the selected 1×/2×/4× output scale, capped at 40 megapixels and 12,000 pixels per side. Upscaling increases pixel dimensions but does not invent AI detail. Validate memory use and output fidelity on real browsers and large images.
- Video source files are limited to 150 MB. FFmpeg WebAssembly encoding can be CPU- and memory-intensive; 720p is the recommended profile for older devices.
- Audio imports are limited to 100 MB.
- Local media processing does not imply that a project is cloud-backed. Cloud upload is an explicit action.

## Deployment and validation

- Static export is configured for GitHub Pages, with `/creative-studio` as the deployment base path.
- GitHub Actions validation and Pages deployment for commit `579bfd6ffdf46991040b22a1ee45305249dbd379` completed successfully.
- Production deployment URL: https://vophh44-byte.github.io/creative-studio/
- Successful CI/build checks do not replace real-browser tests. Verify authentication, uploads, export behavior, memory use and responsive layouts on actual devices before calling the app production-ready.

## Next engineering priorities

1. Verify and improve Supabase account session handling and cloud project management.
2. Add safe cloud project listing and restore without changing the local-first behavior.
3. Test Photo Studio export resolution and cloud-upload size handling.
4. Add cloud backup to Video, Audio and Voice only after their project data formats are stable.
5. Continue removing genuinely unused code/dependencies only after checking references and confirming the build.

## PDF Studio capabilities

- PDF Studio supports local preview, original download, browser printing, selected-page extraction, merge, and clockwise rotation of all pages or a selected page range.
- Page management now also supports deleting selected pages and exporting a reordered copy using a complete page-number sequence. The original input file is never overwritten.
- Page operations use pdf-lib in the browser. Encrypted, damaged or unusually complex PDFs may not be supported; annotation, compression and signing are not yet implemented.
- PDF files are limited to 50 MB each and merged input is limited to 100 MB total. Large documents can still consume substantial browser memory.


## Graphic Design Studio capabilities

- Graphic Design Studio uses a lightweight Canvas 2D layer editor with text and rectangle layers, drag positioning, visibility, layer ordering, colour and size controls, image placement and PNG export.
- Three editable starter templates are available: editorial poster (square), social story (vertical) and video thumbnail (landscape). Users can align the selected layer to the left/centre/right or top/middle/bottom of the canvas. Projects can be exported as versioned `.cstudio` JSON files and reopened locally; embedded source images are included in the project file. Opening validates the format, version, layer data and embedded image before replacing the current design.
- PNG export renders multiline text consistently and excludes editor selection outlines. Templates replace the current design and clear the placed image; the original image file is not modified.
- Object resize handles, rotation, multi-page documents and SVG/PDF export are not implemented yet. Browser interaction and export fidelity still require real-device testing.
