# Creative Studio

A lightweight, browser-first creative workspace with separate Photo, Video, Audio and Voice studios.

## Studios

- **Photo Studio:** image adjustments, filters, crop presets, drawing, text overlays, undo/redo, PNG/JPG/WebP export with 1×/2×/4× resampling (exports are based on the capped editing preview, not a fresh full-resolution render from the original source), and local project saving in IndexedDB. Images above 40 megapixels are rejected to reduce browser-memory crashes.
- **Video Studio:** local preview, in/out trimming and MP4 export with FFmpeg WebAssembly. Choose 720p, 1080p or original dimensions. Encoding runs on the device and can be demanding; 720p is recommended for older laptops.
- **Audio Studio:** local preview, volume control, range trimming, WAV export and local project saving.
- **Voice Studio:** microphone recording, pause/resume, playback and WebM download.

## Cloud account and backup

Creative Studio uses the dedicated Supabase project configured in `src/lib/supabase.ts`. The browser uses a Supabase **publishable** key; never put a service-role key in frontend code.

- Email/password account registration and sign-in are available at **Cloud account**.
- Supabase stores private project records in `creative_projects` and private media in the `creative-media` bucket.
- Row Level Security and storage policies restrict records and files to their owning signed-in user.
- The **Photo Studio** currently has a **Back up to Supabase cloud** action. Other studios remain local-first and are not yet connected to cloud backup.
- Photo projects continue to save locally in the current browser. Cloud backup is an additional copy, not a replacement.
- Cloud project browsing/restoration and cross-device restore are still being developed. Do not assume a successful upload until the app displays its confirmation.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run lint
npm run build
```

GitHub Actions runs both checks on pushes and pull requests to `main`.

## Deployment

The static site is deployed to GitHub Pages:

https://vophh44-byte.github.io/creative-studio/

The deployment workflow builds with `GITHUB_PAGES=true` and publishes the `out` directory. The site is static; authentication and database operations run directly from the browser through Supabase.

## Privacy and performance

- Photo, video, audio and voice editing run in the browser. Media is not sent to an app server during normal local editing.
- Cloud backup uploads only when the user explicitly chooses the Photo Studio cloud-backup action.
- Photo projects and audio projects saved locally are stored in browser IndexedDB on that device. Clearing browser data may remove those local copies.
- Video export downloads the single-thread FFmpeg WebAssembly engine from jsDelivr on first use (about 30 MB). The selected video is processed locally, but encoding uses CPU, memory and battery.
- Large media files may exceed available browser memory or the configured Supabase storage upload limit.

## Known limitations

- Video Studio is a trim-and-export workflow, not a full multi-track timeline editor.
- Advanced audio effects such as EQ, compression, denoising and transcription are not implemented.
- Voice recordings are downloadable locally; cloud backup is not implemented.
- Cloud project library browsing and restore are not implemented yet.
- Real-browser QA across different devices and a full security review remain necessary.
