# Development setup

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Validate

```bash
npm run lint
npm run build
```

## Supabase

The current browser client is configured in `src/lib/supabase.ts` for the dedicated Creative Studio Supabase project and uses its publishable key. The publishable key is intended for browser use; do not add a service-role key to this repository.

The database table, private storage bucket and owner-scoped Row Level Security policies are already configured for this project. Cloud sign-in and Photo Studio backup are implemented in source, but should be tested with a real account before relying on them.

## Deployment

Pushes to `main` run validation and deploy the static export to GitHub Pages. The deployment workflow sets `GITHUB_PAGES=true` so Next.js uses the correct repository base path.

## Privacy

Editing and export are local to the browser unless the user explicitly chooses a cloud-backup action. Local IndexedDB projects remain on the current browser/device. Cloud backups are private to the signed-in account under the configured Row Level Security and storage policies.
