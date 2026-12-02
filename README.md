# SABAREESH — THE SERIES

A cinematic, streaming-inspired portfolio for **Sabareesh Chandaka**: Full-Stack Developer and B.Tech CSE (AI & ML) student.
Every section is an episode, every project is an Original, and the whole site plays like a series.

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with Netflix or any other streaming service and uses none of their logos.

## Run it locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

The static site is written to `dist/` and can be deployed as-is to Vercel, Netlify, GitHub Pages or any static host.

## Updating the content

**All content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).** It was generated from the resume, and every component reads from it.

| To change… | Edit |
| --- | --- |
| Name, intro, email, LinkedIn, GitHub, LeetCode | `profile` |
| Education | `education` |
| Internships | `experience` |
| A project, or a new one | `projects` (add an object; it appears in Originals, the overlay, the resume sheet and the counts) |
| Achievements / certifications | `achievements`, `certifications` |
| Skills and their "where it's used" notes | `skillCategories`, `skillEvidence` |
| Seasons and episodes (My Journey) | `seasons` |
| Top 10 row | `topPicks` |
| ▶ Play Intro highlight reel | `introSlides` |
| Profile order (Recruiter / Developer / Creative) | `viewerProfiles` |
| Opening studio card text | `profile.originalLabel` |

### A few things to double-check

These were taken from the resume as closely as possible — confirm them in `src/data/portfolio.ts`:

- **LinkedIn URL** — the resume showed `linkedin.com/in/Sabareesh Chandaka/`, which isn't a clean URL. `profile.links.linkedin` is set to `https://www.linkedin.com/in/sabareesh-chandaka`; replace it with your exact profile link.
- **Project years** — the resume lists no years for the projects, so `2024`/`2025` are reasonable placeholders. Adjust `year` on each project if needed.
- **Project links** — the two "Website Link" entries point to the `lnkd.in` short links from your resume (`demo`). Add a `github: '...'` field to any project whose repo is public and a GitHub button appears automatically.
- **Metrics** — the resume lists no numbers for the projects, so the "Result / Impact" grid is hidden. Add a `metrics: [{ value, label }]` array to any project to switch it on.

**Resume:** replace `public/assets/Sabareesh_Chandaka_Resume.pdf` with an updated copy (keep the same filename, or update `profile.resumePdf`).

## Your photo (optional but recommended)

The site currently uses a generated **placeholder portrait** (a monogram card) so it runs out of the box. To use your own photo:

1. Add two files to the project root:
   - `pic1.jpeg` — a high-resolution photo of you.
   - `pic.png` — the same photo with the background removed (same framing).
2. Run:

   ```bash
   npm run images
   ```

   This rebuilds the responsive WebP portraits and the social share image in `public/assets/`.

If you don't have a background-removed cutout, you can regenerate just the placeholder with `node scripts/gen-placeholder.mjs`.

## What's inside

```
src/
  data/portfolio.ts        ← single source of truth (from the resume)
  App.tsx                  ← stages: opening → profile select → home; overlays
  components/
    OpeningSequence        ← black → studio card → SABAREESH → THE SERIES → portrait → ▶ PLAY
    ProfileSelector        ← "Who's watching?" (changes section order only)
    Navbar                 ← hide-on-scroll nav, profile switcher, mobile menu
    Hero                   ← billboard: parallax portrait, particles, light streaks, floating chips
    PlayIntro              ← ▶ Play Intro: zoom into portrait → highlight reel (pause, ← →, tap zones)
    ContinueWatching       ← cards with real "watched" progress bars
    About                  ← The Pilot
    Seasons / EpisodeCard  ← My Journey as seasons and episodes
    Originals / ProjectCard← pinned horizontal sequence on desktop, swipe rail on touch
    ProjectModal           ← full-screen project overlay with a shared-element transition
    TopPicks               ← Top 10-style row
    Skills                 ← skill genres; each card shows where the skill appears
    Achievements           ← award-poster cards + certification rail
    ResumeViewer/ResumeModal ← designed resume sheet, PDF viewer, download
    FinalCTA               ← TO BE CONTINUED… + contact links
    CustomCursor, fx.tsx   ← cursor states, magnetic buttons, 3D tilt, text reveals, particles
  hooks/                   ← Lenis smooth scroll + scroll lock, media queries, watch progress
scripts/build-images.mjs   ← portrait/share-image pipeline (sharp), from your photo
scripts/gen-placeholder.mjs← generates the placeholder portrait used when no photo is supplied
```

**Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, Lenis.

## Accessibility and performance

- `prefers-reduced-motion` is respected: smooth scroll, the custom cursor, tilt, particles, grain and the pinned horizontal scroll turn off, and the opening jumps straight to its final frame.
- Hover effects only run on devices with a precise pointer. Touch devices get tap interactions and native swipe rails.
- The custom cursor appears only with a mouse or trackpad.
- Overlays close with Esc, and the highlight reel supports Space and the ← → keys.

## Keyboard shortcuts

- **Opening:** Enter or Esc skips it.
- **Play Intro:** Space pauses, ← and → change slides, Esc closes.
- **Project and resume overlays:** Esc closes.
