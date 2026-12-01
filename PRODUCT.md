# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Broad tech/general audience: recruiters, hiring managers, peers, and anyone who lands on the site from a shared link (LinkedIn, GitHub, resume, social). Not narrowly tuned to one hiring persona — the site should read well to a security-specific hiring manager and to a general visitor alike.

## Product Purpose

A personal portfolio for Chaitanya ANV ("Chaithu"), a Security Engineer, presenting his real work (projects, experience, open source, certifications, tools) and giving visitors a way to reach him. Success means a visitor quickly understands who he is and what he's done, and can act (view a project, read the experience, get in touch).

## Positioning

A security engineer's portfolio built around a Spider-Man / Iron Man ("Jarvis HUD") visual identity — distinct from the generic minimal-dark-SaaS template most engineering portfolios use. The site itself (its build pipeline, its own secret-scanning on deploy) is presented as one of the proof points of the author's security practice.

## Operating Context

- Static site, React + TypeScript + Vite + Tailwind + Framer Motion, deployed to GitHub Pages via GitHub Actions (gitleaks scan gate, then build, then deploy).
- Single long-scroll page with sections: Hero, About, Impact (metrics), Projects, Experience ("Work"), Open Source & Certifications ("Code"), Tools, Contact.
- Content lives in `src/data/site.ts` (single source of truth for copy, metrics, projects, experience, toolkit).
- Interactive signature features: a custom Spider-Man mask in the hero that flips to a real photo of the author on click; a custom spider-web cursor/particle trail (desktop only); a command palette (Cmd/Ctrl+K); a career-phase horizontal carousel; an interactive "defense reactor" principles wheel; an interactive security pipeline diagram (Code → Build → Test → Cloud → Respond, plus AI Security / Research Lab side tracks).
- Resume link is intentionally a "Coming soon" placeholder (no resume PDF published yet).

## Capabilities and Constraints

- No backend, no auth, no forms — all "contact" actions are `mailto`/external profile links (GitHub, LinkedIn, Instagram, email).
- Never publish employer-internal details (internal project names, ticket IDs, internal metrics) or personal details beyond what's already public on the site. Endpoint/SIEM/threat-intelligence vendor names stay described as capabilities, not named.
- No long dashes in site copy. No duplicate/restated content across sections.
- Certifications and awards sections exist with some "coming soon" / unconfirmed placeholders (awards have no certificate images yet) — these are honest pending states, not to be replaced with invented proof.
- Full page content is real (verified against `src/data/site.ts`); no fabricated metrics or testimonials anywhere on the site.

## Brand Commitments

- Name/handle: "Chaithu" / "Chaitanya ANV", `@sec` suffix in the nav wordmark.
- Visual identity: Spider-Man red + Iron Man gold + "Jarvis HUD" cyan-blue, dark theme only. This is a deliberate, hand-built personal identity (not a generic template), built over many iterations with the author directly art-directing it — most recently reaffirmed when a prior "unslop" pass that flattened it to one neutral accent was explicitly rejected and rolled back for making the site feel "dull" and lifeless.
- The Spider-Man mask (flip-to-photo), the spider-web cursor, and the HUD/reactor motifs are the site's signature and are not to be treated as generic decoration to strip out.

## Evidence on Hand

- All project, experience, tool, and certification content in `src/data/site.ts` is real and already verified (no placeholder values, no fabricated numbers).
- Real photo asset for the hero flip: `src/assets/profile-mask.webp` (background removed).
- Real logos for tools in `src/assets/logos/`.
- No resume PDF yet (`site.links.resume` is empty — nav shows "Coming soon").
- No award certificate images yet.

## Product Principles

- The site is evidence of the author's own security practice (secret-scanned CI, real code), not just a description of it.
- Breadth over narrow specialization: shown as an all-round security engineer (AppSec, cloud, detection/response, AI security), not pigeonholed into one niche.
- Say each thing once — no restating the same fact across sections.
- The hand-built visual identity (Spider-Man/Iron Man/Jarvis) is the brand, not a trend to be normalized away; changes should sharpen it, not flatten it.
- Honesty over hype: pending items (resume, awards) are shown as genuinely pending, never faked.

## Accessibility & Inclusion

No formal standard was specified. The existing implementation already includes: keyboard-accessible dialogs with focus trapping/restoration, `prefers-reduced-motion` handling throughout, visible focus-ring styling, and `alt` text on all images.
