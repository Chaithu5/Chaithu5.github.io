# Chaitanya ANV · Security Engineer

### Live site: [chaithu5.github.io](https://chaithu5.github.io)

[![Deploy to GitHub Pages](https://github.com/Chaithu5/Chaithu5.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/Chaithu5/Chaithu5.github.io/actions/workflows/deploy.yml)

[![Preview of the portfolio](public/og-image.png)](https://chaithu5.github.io)

My personal portfolio, built around a Spider-Man and Jarvis theme: a security engineer's work, open source and skills, presented as an interactive heads-up display.

## Highlights

| Feature | What it does |
|---|---|
| Animated hero | A hand-built SVG mask that turns toward your cursor, framed by rotating HUD rings |
| Voice intro | A short recorded greeting with captions, played only when you ask |
| Defense reactor | Six security principles as one connected, rotating system |
| Project dossiers | Problem, action and result for each project in a focused pop-up |
| Career timeline | A sideways strip you can scroll, drag or step through |
| Secure pipeline | The toolkit shown as one change travelling from code to response |
| Command console | Press `Ctrl K` or `⌘ K` to jump anywhere |
| Spider thread | A spider descends as you scroll and doubles as page navigation |
| Living web | Background particles spin a web around your mouse or finger |

## Accessibility

- Keyboard navigation with visible focus outlines and a skip link
- Reduced-motion preference respected
- Captions for audio
- Layouts for phones, tablets and desktops

## Tech stack

- [React 18](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) for development and builds
- [Tailwind CSS](https://tailwindcss.com) for styling
- [Framer Motion](https://motion.dev) for animation
- [Lucide](https://lucide.dev) and [Simple Icons](https://simpleicons.org) for icons
- SVG and Canvas for the artwork and effects, with no 3D libraries

## Run it locally

Requires Node.js 22.18 or newer.

```bash
git clone https://github.com/Chaithu5/Chaithu5.github.io.git
```

```bash
cd Chaithu5.github.io
```

```bash
npm ci
```

```bash
npm run dev
```

`npm run build` type-checks the project and writes the production site to `dist/`.

## Project structure

```text
src/
  data/site.ts          All text, links, projects and tools
  components/sections/  Page sections, top to bottom
  components/ui/        Hero artwork, HUD, cursor, dialogs and effects
  assets/logos/         Tool logos
public/                 Voice intro, share image, icons and credits
.github/workflows/      Secret scan, build and deployment
```

## Updating content

Most changes need only [`src/data/site.ts`](src/data/site.ts).

- **Award certificate:** add the image to `public/awards/` and set its `image` path
- **Resume:** add `public/resume.pdf` and set `links.resume` to `/resume.pdf`

Remove personal details and image metadata from files before adding them. Everything in this repository is public.

## Deployment and security

Every push to `main` runs a GitHub Actions workflow that:

1. Scans the full history for secrets with [gitleaks](https://github.com/gitleaks/gitleaks), using a checksum-verified binary
2. Installs the locked dependencies and builds the site
3. Publishes it to GitHub Pages

Actions are pinned to commit hashes, each job has only the permissions it needs, and GitHub secret scanning with push protection is enabled.

## Credits and rights

Tool logos belong to their owners; icon sources and licenses are listed in [`public/credits.txt`](public/credits.txt).

This is a fan-inspired personal project, not affiliated with or endorsed by Marvel. Spider-Man, Iron Man and Jarvis belong to their respective owners.

The written content and voice recording are personal. Please do not reuse them.

## Connect

[LinkedIn](https://www.linkedin.com/in/chaitanya-anv/) · [GitHub](https://github.com/Chaithu5) · [Instagram](https://www.instagram.com/chaithu_anv/)
