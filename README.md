# withkassh

Personal portfolio for Kasshley Vinluan — built with Next.js (App Router) + TypeScript, no UI libraries.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Requires Node.js 18.18 or newer.

## Make it yours

Almost everything lives in **`lib/site.ts`**:

- `email` — your real email (currently a placeholder)
- `githubUsername` — your GitHub username; the contribution graph at the bottom then shows your real activity
- `links` — your LinkedIn / GitHub / Instagram URLs
- `projects` — add an `image` (e.g. `"/quarto.png"` placed in `/public`) and an optional `href`
- `notes` and `stack`

Your photo: drop it in **`public/me.jpg`** — the Polaroid picks it up automatically.

## Interactive bits

| Thing | Where | How it works |
| --- | --- | --- |
| Fridge magnets | `components/MagnetBoard.tsx` | Drag any letter or chip; "tidy up" snaps them back |
| Napping cat | `components/NappingCat.tsx` | Click / stroke to pet. Pet it too much and it leaves for a bit |
| Pet counter | `lib/usePets.ts`, `app/api/pets/route.ts` | Saved per visitor by default (see below) |
| Yarn ball | `components/YarnPlay.tsx` | Drag & throw (or tap) — a cat chases it and bats it back a few times |
| Copy email + local time | `components/Contact.tsx` | Time is shown in Asia/Manila |
| GitHub graph | `components/GitHubGraph.tsx` | Uses the free github-contributions-api.jogruber.de |

### Shared pet counter (optional)

Out of the box, each visitor's browser keeps its own pet count. To make it one global count for everyone:

1. Create a free Redis database at https://upstash.com
2. Copy its REST URL and token into `.env.local` (and into Vercel → Project → Settings → Environment Variables):

```
UPSTASH_REDIS_REST_URL=...
UPSTASH_REDIS_REST_TOKEN=...
```

## Deploy

Push to GitHub and import the repo on https://vercel.com — no extra config needed.

## Fonts

Inter for everything, JetBrains Mono only for the `</>` magnet (both loaded via `next/font`).
