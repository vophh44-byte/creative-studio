# Creative Studio

A premium, browser-first creative workspace for photo, video, audio and voice editing.

**Brand promise:** Create without limits. One studio. Every creative tool.

## Features currently in the codebase

- Responsive dashboard with navigation to each workspace.
- **Photo Studio** — local image selection, brightness, contrast, saturation, rotation, reset and PNG export.
- **Video Studio** — local preview, playback controls, mute, seeking and clip-range review. Trimmed-video encoding/export is not implemented yet.
- **Audio Studio** — local audio decoding, waveform preview, playback, volume, trim selection and WAV export.
- **Voice Studio** — microphone recording, pause/resume, playback preview and local download.
- **Local-first media processing** — selected media is not uploaded to a server in this version.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Routes

- `/` — Creative Studio dashboard
- `/photo-editor` — image editing
- `/video-editor` — video preview and clip-range review
- `/audio-studio` — waveform, trim and WAV export
- `/voice-studio` — microphone recording

## Privacy and account infrastructure

No authentication, database or cloud media storage is connected yet. Media stays in the browser during the current editing session. A dedicated Supabase project must be created before adding user accounts or cloud projects. Do not reuse unrelated Supabase projects or credentials. Any future exposed tables and Storage buckets must enforce per-user ownership with Row Level Security and Storage policies. Never expose a Supabase service-role key in browser code.

## Validation

```bash
npm run lint
npm run build
```

The production build has not yet been verified in the development environment.

## Roadmap

1. Add actual video trim/re-encode/export.
2. Improve audio processing with EQ, compression and noise reduction.
3. Add a separate Supabase project, authentication and RLS-protected private project storage.
4. Add automated tests, browser compatibility checks and deployment configuration.
