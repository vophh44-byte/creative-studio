# Creative Studio

Premium, browser-first creative workspace for photo, video, audio and voice.

## Implemented workspaces
- **Photo Studio:** choose a local image, adjust brightness/contrast/saturation, rotate, reset and export PNG.
- **Video Studio:** local video preview, playback and in/out range selection. Re-encoded trimmed export is not yet implemented.
- **Audio Studio:** local audio preview, volume, in/out trimming and WAV export.
- **Voice Studio:** microphone recording with pause/resume, playback and WebM download.
- Responsive charcoal, champagne-gold and warm-white dashboard design.

## Run locally
Requires Node.js 20.9+.
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Quality checks
```bash
npm run lint
npm run build
```

## Privacy status
Current media selection, preview and editing work in the browser. Sign-in, database storage and cloud media uploads are not configured. Account-based private projects must not be enabled until a separate Supabase project and per-user Row Level Security policies are configured. Never put a service-role key in frontend code.

## Known limitations
- Video clip boundaries are for preview only; video encoding/export is not included yet.
- Audio denoising, EQ and multitrack editing are not included yet.
- User accounts, saved projects and cloud storage are not configured.
- Production build has not yet been verified.
