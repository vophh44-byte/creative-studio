# Development status

## Implemented in source
- Responsive Creative Studio dashboard and navigation
- Photo Studio: local image selection, brightness, contrast, saturation, rotation, reset, PNG export, and save/reopen/delete photo projects in browser IndexedDB
- Video Studio: local preview, playback, in/out selection and browser-side MP4 re-encoding/export using FFmpeg WebAssembly
- Audio Studio: local decoding, waveform preview, playback, volume, trim selection and WAV export
- Voice Studio: microphone recording, pause/resume, preview and local download
- Local-first media handling; media is not uploaded to an app server
- Photo project library stored only in the current browser/device using IndexedDB

## Current video export behavior
- First use downloads the single-thread FFmpeg WebAssembly core from jsDelivr (about 30 MB)
- Selected clip is re-encoded to H.264/AAC MP4 in the browser
- Source file limit is currently 150 MB to reduce browser memory risk
- Large exports can be slow and use substantial memory, CPU and battery
- Output is generated locally as a browser download

## Not yet implemented
- Advanced timeline editing, transitions, captions and filters
- Advanced audio effects (EQ, compression, denoise, transcription)
- User authentication, private cloud project storage, cross-device sync and database integration
- Production deployment, automated browser tests and security audit

## Privacy
Current media workflows are client-side. No media upload endpoint or cloud storage is configured. The FFmpeg core is downloaded from jsDelivr, but user video files are not sent there. This is a development build, not a security-audited production service.

## Validation
GitHub Actions run #11 completed successfully, including npm install, ESLint and the Next.js production build. Run #14 is validating the new local photo-project feature; confirm its result before treating that feature as build-verified. Real-browser editor and export tests have not yet been performed.


## December 2026 improvement pass
- Added full-resolution HD PNG and high-quality JPG photo exports, high-quality canvas smoothing, clearer broken-image handling, and a 40-megapixel safety limit.
- Added selectable fast 720p, Full HD 1080p, and original-resolution video export profiles. The single-thread browser encoder remains CPU-intensive; 720p is recommended for older devices.
- Added a separate IndexedDB-backed local audio project library to save, reopen, and delete audio sessions on this device.
- Improved responsive editor controls and visible keyboard focus states.
- These changes are committed; GitHub Actions validation and Pages deployment are pending. Manual browser/device QA is still required.
