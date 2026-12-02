# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — start the dev server (Turbopack) at http://localhost:3000
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config via `eslint-config-next`)

There is no test suite in this repo.

## Architecture

This is a single-page Next.js 16 (App Router) portfolio site. There is exactly one route (`src/app/page.tsx`), which renders a fixed stack of section components in order:

```
Navbar → Hero → LogoTicker → About → Services → Projects → Skills → BookCall → Contact  (+ FloatingBookButton)
```

Outbound links (Calendly booking URL, email, WhatsApp, socials) live in `src/lib/links.ts` — change them there, not in components. Booking is intentionally visible without scrolling: the navbar "Book a call" button (shown on every screen size), the hero's primary CTA, and `FloatingBookButton` (visible from page load, hidden only while the `#book` section with the embedded Calendly iframe is on screen).

Each section is a self-contained client component (`"use client"`) in `src/components/`, scroll-linked via matching `id` attributes (`#home`, `#projects`, `#contact`, etc.) that the Navbar and Hero CTAs link to with plain anchor hashes — there is no router-based navigation between sections.

Content is data-driven inline within each component, not pulled from a CMS or external source:
- `Projects.tsx` — a `projects` array of objects (title, description, tags, image, link). **Order in this array is the literal display order** on the page; reordering the portfolio means reordering this array.
- `Skills.tsx`, `Services.tsx`, `Contact.tsx` (socials list) follow the same pattern — edit the local array/object, not a config file.
- Shared section headings use `SectionHeading.tsx` (numbered eyebrow + serif title); every booking CTA uses `BookCallButton.tsx`.

Styling is Tailwind CSS v4 using the `@theme inline` mechanism in `src/app/globals.css`, which maps CSS custom properties (`--background`, `--foreground`, `--accent`, `--accent-2`, `--muted`, `--border`, `--surface`) to Tailwind color tokens (`bg-background`, `text-accent`, `border-border`, etc.). Keep the owner's palette (light background, navy text, blue accent) and the Geist font; don't introduce new colors or fonts. Keep the design plain: no gradients, glows or em-dash-heavy copy. Change the site's color palette by editing the `:root` custom properties in `globals.css`, not by hardcoding hex values in components.

Animations use `framer-motion` (`motion.div`/`motion.a` with `initial`/`whileInView`/`viewport` props) — this is the established pattern for any new section entering the viewport.

Images go through `next/image`. Project screenshots live under `public/projects/<project-slug>/`; the headshot is `public/headshot.png`.

## Deployment

- Hosted on Netlify (site: `tolulope-fatoyinbo-portfolio`, ID `c78dbcad-e0ad-4f88-8ea8-d0d95594bb92`), built via `@netlify/plugin-nextjs`. Build settings (command `npm run build`, publish `.next`) are configured in the Netlify UI, not a `netlify.toml` in the repo root.
- Source is mirrored to GitHub at `teejay26814/portfolio` (public).
- Deploy from the CLI with `netlify deploy --prod --build`. On Windows, a stale `next dev`/`next build` process can hold a file lock on `.next` and make the plugin's `onPostBuild` rename step fail with "Failed publishing static content" — if that happens, kill leftover Node processes and `rm -rf .next` before retrying.
- The GitHub repo is not connected to Netlify's git-based auto-deploy; deploys are pushed manually via the CLI after pushing to GitHub.
- From a Claude Code cloud session (token injected by the network proxy, so `NETLIFY_AUTH_TOKEN=proxy-injected NODE_USE_ENV_PROXY=1`), a plain `netlify deploy --prod --build` fails because the build calls `api.netlify.com`'s extensions host (`api.netlifysdk.com`) without the token. Instead: `netlify link --id <site id>`, then `netlify build --offline` and `netlify deploy --prod --no-build --dir .netlify/static`, with a temporary `netlify.toml` (not committed) that sets `publish = ".next"` and re-adds the Next runtime's `/_next/image` → `/.netlify/images` redirects and `/_next/static/*` cache header. Without those redirects every `next/image` returns 400. Always check images load on the live site afterwards.
