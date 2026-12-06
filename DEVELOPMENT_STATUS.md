# Development status

## Implemented in source
- Responsive Creative Studio dashboard and navigation
- Photo Studio: local image selection, brightness, contrast, saturation, rotation, reset and PNG export
- Video Studio: local preview, playback, in/out selection and browser-side MP4 re-encoding/export using FFmpeg WebAssembly
- Audio Studio: local decoding, waveform preview, playback, volume, trim selection and WAV export
- Voice Studio: microphone recording, pause/resume, preview and local download
- Local-first media handling; media is not uploaded to an app server

## Current video export behavior
- First use downloads the single-thread FFmpeg WebAssembly core from jsDelivr (about 30 MB)
- Selected clip is re-encoded to H.264/AAC MP4 in the browser
- Source file limit is currently 150 MB to reduce browser memory risk
- Large exports can be slow and use substantial memory, CPU and battery
- Output is generated locally as a browser download

## Not yet implemented
- Advanced timeline editing, transitions, captions and filters
- Advanced audio effects (EQ, compression, denoise, transcription)
- User authentication, private cloud project storage and database integration
- Production deployment, automated browser tests and security audit

## Privacy
Current media workflows are client-side. No media upload endpoint or cloud storage is configured. The FFmpeg core is downloaded from jsDelivr, but user video files are not sent there. This is a development build, not a security-audited production service.

## Validation
The GitHub Actions workflow was added. One observed run failed at Node setup because npm caching expected a lockfile; the workflow was adjusted to remove that cache requirement. The updated workflow and latest source still need a successful CI run. Production build has not yet been verified.
