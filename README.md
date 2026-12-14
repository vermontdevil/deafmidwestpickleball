# Deaf Midwest Pickleball

A static React site for Deaf Midwest Pickleball. The site preserves the existing public routes and tournament photo archive. The June 2026 event is presented as completed; future dates are not published until confirmed.

## Local development

- `pnpm install`
- `pnpm run dev`
- `pnpm run typecheck`
- `pnpm run build`

## Cloudflare Pages

Connect this GitHub repository to Cloudflare Pages and use the repository root. Set the build command to `pnpm run build` and the build output directory to `dist`. The site is a static Vite build with client-side route handling. Cloudflare Pages can create preview deployments for branches and pull requests.

## Content editing note

The previous Markdown files and `.pages.yml` are preserved from the earlier site. The new React pages currently use content in `src/App.tsx`, so edits made through the previous PagesCMS configuration will not change the new pages until content syncing is added.

Manual checks were selected for site monitoring; this repository does not include an automated uptime-alert service.
