# Development status

## Implemented in source

- Responsive Creative Studio dashboard and navigation
- Photo Studio: local image selection, brightness, contrast, saturation, rotation, reset and PNG export
- Video Studio: local video preview, play/pause, mute, seeking and selected in/out range playback
- Audio Studio: local decoding, waveform preview, playback, volume, trim selection and WAV export
- Voice Studio: microphone recording, pause/resume, preview and local download
- Local-first media handling; no media upload or cloud storage is configured

## Not yet implemented

- Re-encoding and exporting trimmed video
- Advanced studio-grade audio effects (EQ, compression, denoise, transcription)
- User authentication, private cloud project storage and database integration
- Production deployment, automated tests and security audit

## Privacy

Current media workflows are client-side. No media upload endpoint is configured. This is a development build, not a security-audited production service.

## Validation

Run `npm install`, then `npm run lint` and `npm run build` using Node.js 20.9+. Production build has not yet been verified in this environment.
