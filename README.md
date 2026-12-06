# Creative Studio

Premium, browser-first creative workspace for photo, video, audio and voice.

## Implemented workspaces
- **Photo Studio:** choose a local image, adjust brightness/contrast/saturation, rotate, reset, save and reopen projects in this browser, and export full-resolution lossless PNG or 94%-quality JPG. Images above 40 megapixels are rejected with a clear message to protect browser memory.
- **Video Studio:** local preview, in/out range selection and browser-side MP4 re-encoding/export using FFmpeg WebAssembly. Choose fast 720p, Full HD 1080p or original dimensions; the 720p profile is the recommended balance for older devices.
- **Audio Studio:** local audio preview, volume, in/out trimming and WAV export.
- **Voice Studio:** microphone recording with pause/resume, playback and WebM download.
- Responsive charcoal, champagne-gold and warm-white dashboard design.

## Public website deployment

The repository includes a GitHub Actions workflow that builds a static site and deploys it to GitHub Pages on pushes to `main`.

- Expected website address: https://vophh44-byte.github.io/creative-studio/
- In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions** if it is not already selected. The deployment workflow then publishes updates automatically.
- This is a static, browser-only deployment. Sign-in, cloud accounts and cloud project sync are not enabled.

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

## Image and performance safeguards
- The dashboard artwork is CSS-generated, so it does not depend on remote image URLs that can break or disappear.
- Unsupported or damaged image files show an actionable error instead of silently replacing the current preview.
- Photo export preserves source pixel dimensions; browser memory remains the limiting factor for very large images.
- Video export uses a single-thread WebAssembly encoder and an ultrafast preset. It remains CPU- and memory-intensive; 720p is the lighter option. The app does not claim GPU acceleration.

## Known limitations
- Video export currently re-encodes to MP4 (H.264/AAC); advanced timeline editing, filters, transitions and captions are not implemented.
- Audio denoising, EQ and multitrack editing are not included yet.
- User accounts, cross-device project sync and cloud storage are not configured. Only photo projects can currently be saved locally.
- Real-browser export tests and a security audit are still required before deployment.
