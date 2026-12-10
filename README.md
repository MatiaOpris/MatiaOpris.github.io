# Matia Opriș — developer portfolio

A static React + Vite + Tailwind CSS v4 site. No backend, no database. It uses hash routes (`#/projects`), so it works on GitHub Pages without server rules.

## Project structure

```
src/
  main.tsx              Entry point
  App.tsx               Composes providers: transition → router → shell
  index.css             Design tokens (@theme), global styles, transition/hero keyframes
  app/
    routes.tsx          Site map: path pattern → page + title
    Shell.tsx           Page chrome: background, nav, <main>, footer, transition overlay
  content/              All site copy and data. Edit here, not in components
    profile.ts          Name, links, email, Web3Forms key
    navigation.ts       Menu items
    projects.ts         Projects (order matters) and technology filters
    tech.ts  journey.ts  about.ts  copyright.ts
  pages/                One file per route. Thin: layout + content, no business logic
  components/
    ui/                 Design-system primitives: Button, SectionHeading, TechBadge, SocialLink, TextLink, Logo
    layout/             Nav, MobileMenu, EffectsToggle, Footer
    Icons.tsx           Inline SVG icons
  features/             Self-contained feature modules
    transition/         Lightning page transition (provider, overlay, effects on/off preference)
    ideas/              "Suggest an idea" dialog (form, sanitising, delivery)
    projects/           ProjectCard, ProjectVisual (conceptual previews)
    home/  journey/     EnergyCore hero art, Timeline
  lib/                  Framework-agnostic helpers: hash router, bolt geometry, cx, useParallax
```

Conventions: one component per file with a default export; each folder has an `index.ts` that re-exports by name; imports use the `@/` alias for `src/`.

## Common tasks

- **Add a project:** add an entry to `PROJECTS` in `src/content/projects.ts` (array order = display order).
- **Add a page:** create `src/pages/MyPage.tsx`, add a route in `src/app/routes.tsx`, and a menu item in `src/content/navigation.ts`.
- **Change colours, fonts or radii:** `@theme` block in `src/index.css`.
- **Enable direct idea delivery:** create a free access key at https://web3forms.com and set `web3formsKey` in `src/content/profile.ts`. While it is empty, the idea box opens the visitor's email app instead.

## Security notes

- No raw HTML is ever injected; all text is rendered through React.
- Idea input is sanitised and length-capped (`features/ideas/sanitize.ts`); delivery has a timeout and cooldown (`features/ideas/delivery.ts`).
- Production builds include a Content-Security-Policy meta tag (`securityMeta` in `vite.config.ts`). If you add new external services (analytics, fonts, APIs), allow their origins there.

## Scripts

```
pnpm dev      # development server
pnpm build    # production build
pnpm format   # oxfmt (formats the whole repo; run on src only with: npx oxfmt src)
```

## Deploying to GitHub Pages

Build the site and publish `dist/`. For a project site served from `https://<user>.github.io/<repo>/`, set the Vite `base` to `/<repo>/`.
