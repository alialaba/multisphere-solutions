# Multisphere Solutions website

Knowledge. Solutions. Sustainable Impact.

Static site built with [Astro](https://astro.build), vanilla CSS (cascade layers) and minimal vanilla TypeScript. Deployed on Cloudflare Pages.

## Develop

Requires Node 22.23+ (see `.node-version`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # type-check
npm run build    # static output in dist/
```

## Where things live

| What | Where |
|---|---|
| Site name, contact details, services, navigation | `src/config/site.ts` |
| Photos (placeholders — replace files with the same name) | `src/assets/images/` (see `CREDITS.md`) |
| CMS content (insights, projects, team, careers, testimonials, gallery) | `src/content/` |
| Design tokens and global styles | `src/styles/` |
| Design system reference | `/styleguide` (not indexed) |
| Original client copy | `docs/copy/pages.md` |

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Node version: from `.node-version`

Every push to `main` deploys to production.
