# Electrosapiens 3.0 â€” Website

Official website for **Electrosapiens 3.0**, the IEEE PES Student Branch Chapter flagship 24-hour hardware hackathon at Global Academy of Technology, Bengaluru.

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | File-based routing maps directly to the sitemap; optimal for Vercel |
| Styling | Tailwind CSS 3 | Utility-first, easy to keep consistent across pages |
| Fonts | Sora (headings), Inter (body), JetBrains Mono (labels) | Professional, screen-optimised, free via Google Fonts |
| Deployment | Vercel | Zero-config for Next.js; global CDN |

---

## Project Structure

```
website/
â”œâ”€â”€ app/                        # Next.js App Router pages
â”‚   â”œâ”€â”€ layout.tsx              # Root layout â€” Header + Footer on every page
â”‚   â”œâ”€â”€ page.tsx                # Home  /
â”‚   â”œâ”€â”€ tracks/
â”‚   â”‚   â”œâ”€â”€ page.tsx            # Tracks overview  /tracks
â”‚   â”‚   â”œâ”€â”€ powercrafters/
â”‚   â”‚   â”‚   â””â”€â”€ page.tsx        # Track 1  /tracks/powercrafters
â”‚   â”‚   â””â”€â”€ gridminds/
â”‚   â”‚       â””â”€â”€ page.tsx        # Track 2  /tracks/gridminds
â”‚   â”œâ”€â”€ rules/
â”‚   â”‚   â”œâ”€â”€ safety/page.tsx     # /rules/safety
â”‚   â”‚   â”œâ”€â”€ general/page.tsx    # /rules/general
â”‚   â”‚   â”œâ”€â”€ bom/page.tsx        # /rules/bom
â”‚   â”‚   â””â”€â”€ judging/page.tsx    # /rules/judging
â”‚   â”œâ”€â”€ timeline/page.tsx       # /timeline
â”‚   â”œâ”€â”€ contact/page.tsx        # /contact
â”‚   â””â”€â”€ globals.css             # Global styles, CSS variables, font import
â”‚
â”œâ”€â”€ components/
â”‚   â”œâ”€â”€ Header.tsx              # Fixed top bar + 3-line hamburger button
â”‚   â”œâ”€â”€ NavDrawer.tsx           # Slide-in drawer menu (right side)
â”‚   â”œâ”€â”€ Accordion.tsx           # Reusable component for Problem Statements
â”‚   â””â”€â”€ Footer.tsx              # Footer with quick links
â”‚
â”œâ”€â”€ public/
â”‚   â””â”€â”€ rulebook.pdf            # â† Place the official PDF here before deploying
â”‚
â”œâ”€â”€ tailwind.config.ts          # Color tokens + font family definitions
â”œâ”€â”€ next.config.ts              # Next.js configuration
â”œâ”€â”€ tsconfig.json               # TypeScript configuration
â”œâ”€â”€ postcss.config.js           # PostCSS (required by Tailwind)
â””â”€â”€ README.md                   # This file
```

---

## Design System

### Color Tokens

| Token | Hex | Usage |
|---|---|---|
| `bg` | `#0A0A0F` | Page background |
| `surface` | `#111118` | Card / drawer background |
| `surface2` | `#1A1A26` | Nested card / table rows |
| `border` | `#252535` | All borders and dividers |
| `text` | `#EEEEF5` | Primary text |
| `muted` | `#8888A0` | Secondary text, nav links (inactive) |
| `accent` | `#2563EB` | Electric blue â€” links, labels, active state |

### Fonts

| Variable | Family | Used for |
|---|---|---|
| `--font-sora` | Sora | All headings (h1â€“h6) |
| `--font-inter` | Inter | Body text, paragraphs |
| `--font-mono` | JetBrains Mono | Technical labels, currency, spec values |

---

## Development

```bash
# Install dependencies (first time only)
npm install

# Start local dev server
npm run dev
# â†’ http://localhost:3000

# Production build (check before deploying)
npm run build
npm run start
```

---

## Deploying to Vercel

1. Push this `website/` folder (or the whole repo) to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) â†’ **Add New Project** â†’ import the repo.
3. Set **Root Directory** to `website` if the repo contains other folders (content/, rulebook/).
4. Leave all other settings as defaults â€” Vercel auto-detects Next.js.
5. Click **Deploy**.

Every push to `main` will trigger an automatic re-deploy.

### Before deploying: PDF rulebook

Replace the `[GOOGLE_DRIVE_LINK]` placeholders in `app/page.tsx`, `components/NavDrawer.tsx`, and `components/Footer.tsx` with your actual Google Drive sharing link.

---

## Content Source

All page content is sourced from the `content/` directory at the workspace root:

| Content file | Page |
|---|---|
| `01-home.md` | `/` |
| `02-tracks-overview.md` | `/tracks` |
| `03-track-powercrafters.md` | `/tracks/powercrafters` |
| `04-track-gridminds.md` | `/tracks/gridminds` |
| `05-rules-safety.md` | `/rules/safety` |
| `06-rules-general-policies.md` | `/rules/general` |
| `07-rules-bom-sourcing.md` | `/rules/bom` |
| `08-rules-judging-evaluation.md` | `/rules/judging` |
| `09-timeline.md` | `/timeline` |
| `10-contact.md` | `/contact` |
| `11-registration.md` | `/#registration` (block on Home) |

### Placeholders

Items marked `[To be announced]` in the content files should be updated before the site goes live:
- Event date (in `app/page.tsx`)
- Registration close date (in `app/page.tsx`)
- Google Form embed URL (in `app/page.tsx` under `#registration`)
- PDF rulebook link (search for `[GOOGLE_DRIVE_LINK]` in the codebase)
- Timeline dates (in `app/timeline/page.tsx`)

---

## Navigation

- **Hamburger (â˜°)** button â€” top right, always visible on all screen sizes.
- Clicking it opens a right-side drawer with all navigation sections.
- Rules & Regulations expands inline as a labelled sub-group inside the drawer.
- The drawer closes on Escape key, clicking the backdrop, or clicking any link.
- No separate desktop nav bar â€” one consistent menu pattern across all devices.

---

## Build Phases

| Phase | Status | What was built |
|---|---|---|
| 1 | âœ… Complete | Scaffold: config, layout, Header, NavDrawer, Footer, stub pages |
| 2 | âœ… Complete | Home page with all sections |
| 3 | âœ… Complete | Tracks pages (accordion problem statements) |
| 4 | âœ… Complete | Rules & Regulations pages (responsive tables) |
| 5 | âœ… Complete | Timeline + Contact pages |
| 6 | âœ… Complete | Responsive polish + Vercel deployment ready |