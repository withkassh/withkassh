# Project instructions

- This is a Next.js 15 App Router portfolio using React 19, strict TypeScript, and plain CSS. Do not add UI or animation libraries unless explicitly requested.
- Use the existing `@/*` path alias for imports from the repository root. Keep client-only behavior in components with `"use client"`; leave server components and route handlers without a client directive.
- Put editable portfolio content and public identities in `lib/site.ts`. Prefer updating that file instead of hardcoding name, email, links, projects, notes, or stack values in components.
- Build page sections in `components/` and compose them in `app/page.tsx`. Reuse `SectionHead` and the existing component/CSS patterns.
- Put global styles and theme variables in `app/globals.css`. Preserve the existing warm neutral palette, CSS-variable font setup, 760px container, 680px mobile breakpoint, and reduced-motion handling.
- Use semantic HTML and retain existing keyboard, pointer, ARIA, and focus behavior. When changing an interactive component, preserve touch and pointer support and add or adjust accessible labels as needed.
- Treat motion and browser-only state carefully. Clean up timers, animation frames, event listeners, and pointer captures; guard `window`, `document`, and `localStorage` access inside client components or effects.
- Keep API routes under `app/api/` and return simple `Response.json` payloads. Preserve the pet-counter fallback: missing or failed Upstash configuration must remain usable through the visitor's local storage.
- Use environment variables only for secrets or deployment-specific configuration. Do not commit `.env*` files; see `.env*.local` in `.gitignore`.
- Maintain strict TypeScript types. Prefer existing types and helpers; avoid `any`, unnecessary casts, and bypassing framework behavior.
- Make surgical changes. Preserve the existing visual and interaction style unless the request explicitly changes it.
- Run `npm run build` after implementation changes. The repository has no lint or test scripts, so do not invent them; manually verify affected interactions when browser behavior changed.
- Start local development with `npm run dev`; run `npm start` only after a successful build.
