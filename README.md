# Creative Studio

Premium, browser-first creative workspace for photo, video, audio and voice.

## Implemented workspaces
- **Photo Studio:** choose a local image, adjust brightness/contrast/saturation, rotate, reset, save and reopen projects in this browser, and export PNG.
- **Video Studio:** local preview, in/out range selection and browser-side MP4 re-encoding/export using FFmpeg WebAssembly.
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

## Video export notes
The first export downloads the single-thread FFmpeg WebAssembly engine (roughly 30 MB) from jsDelivr. Encoding runs on the user's device; the selected video is not uploaded to the app. Re-encoding can be slow and memory-intensive, especially on older laptops. The current source-file limit is 150 MB. Browser codec support and available memory vary.

## Quality checks
```bash
npm run lint
npm run build
```

## Privacy status
Media selection, preview, editing and photo-project saving run in the browser. Photo projects are stored in IndexedDB on the current device/browser only; they are not synced to an account and may be removed if browser data is cleared. Sign-in, database storage and cloud media uploads are not configured. Account-based private projects must not be enabled until a separate Supabase project and per-user Row Level Security policies are configured. Never put a service-role key in frontend code.

## Known limitations
- Video export currently re-encodes to MP4 (H.264/AAC); advanced timeline editing, filters, transitions and captions are not implemented.
- Audio denoising, EQ and multitrack editing are not included yet.
- User accounts, cross-device project sync and cloud storage are not configured. Only photo projects can currently be saved locally.
- Real-browser export tests and a security audit are still required before deployment.
