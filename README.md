# Anjil Timsina — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: Next.js (auto-detected). No environment variables needed.
4. Deploy — Vercel handles the rest.

## Editing content

All copy lives directly in the components under `components/`:

- `Hero.tsx` — name, tagline, hero trace
- `About.tsx` — story + quick facts
- `Skills.tsx` — skill groups
- `Projects.tsx` — project cards (array at top of file)
- `Journey.tsx` — education + experience
- `Contact.tsx` — contact links (array at top of file)

Design tokens (colors, fonts) are in `app/globals.css`.
