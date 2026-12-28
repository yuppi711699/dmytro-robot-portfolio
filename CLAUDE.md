# CLAUDE.md — Dmytro Slootskyi, Embedded & Robotics Portfolio

Read `docs/HANDOFF.md` before changing any project text. It has the full history, every confirmed fact per project, where each fact came from, and the open questions.

## What this is

A Next.js portfolio for **Dmytro Slootskyi** (Canada), focused on embedded systems and robotics. Headline: **"From device to cloud."** Audience: recruiters and freelance clients. It is the companion of his existing full-stack / security portfolio (`https://dmytro-s-portfolio.vercel.app`, source at `/Users/d/Downloads/job/PET/dmytro-s-portfolio`) but no longer links to it and has no CV download (user decision, 2026-12-20). Deploy target: Vercel free tier.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # must pass before you hand work back
npm run lint    # must pass
```

## Stack (same as the old portfolio — keep it that way)

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · framer-motion · lucide-react · react-icons. Fonts from the `geist` npm package (`geist/font/sans`, `geist/font/mono`) — **not** `next/font/google`, so builds don't depend on Google Fonts. Some AWS icons are missing from the installed react-icons version; `components/Technologies.tsx` falls back to lucide icons (`Cloud`, `Cpu`).

## Layout

| Path | What |
|---|---|
| `content/profile.ts` | Name, headline, roles, summary, stats, contacts, pipeline layers, skills, experience, recognition, certifications, education |
| `content/projects.ts` | All 9 projects (order = display order; `featured: true` = big cards). Fields: slug, media folder, title, subtitle, summary, year, role, context, cover index, overview, built, architecture (flow nodes), stack, recognition, links, note |
| `content/media.ts` | GENERATED list of photos/videos with pixel sizes per folder in `public/projects/`, written by `scripts/generate-media.mjs`. It runs automatically before `npm run dev` / `npm run build`; after adding, renaming or deleting photos while the dev server runs, run `npm run media`. Never edit by hand. A project's `cover` is an index into its folder's photos sorted by name |
| `public/projects/<folder>/` | Web-ready photos (`<folder>-NN.jpg`), compressed videos (`<folder>-video-NN.mp4`) and posters (`-poster.jpg`) |
| `app/page.tsx` | Home: Hero → Projects → Pipeline ("How I build") + Technologies side by side → Experience + Recognition side by side → Footer |
| `app/projects/[slug]/page.tsx` | Project page: facts, hero with blurred backdrop, overview, stack, recognition, gallery (user wants it right under overview/stack), "What I built", flow diagram, prev/next |
| `components/` | Header (floating glass bar, active-section glow, mobile menu), Hero (glass panel, blended portrait, floating cards, PCB traces), Pipeline, Projects, Technologies, Experience, Recognition, Footer, Gallery (lightbox + video), FlowDiagram, SectionTitle, Portal (page frame), GlassShape (+ GlassDefs), MotionProvider |
| `app/contacts`, `app/privacy` | Copied from the old portfolio (keep them; legal pages) |
| `app/not-found.tsx` | Dark 404 page (Next's default one is white in light mode) |
| `app/opengraph-image.tsx` | The link-preview picture (1200×630: name, tagline, headline, portrait, first stat) that Telegram, LinkedIn, X etc. show for the home/contacts/privacy pages; project pages use their cover photo. Built by `next/og` at build time. Its renderer ignores `inset`, CSS masks on photos and `mix-blend-mode`, so the portrait fades with ink-coloured gradient overlays. Preview it at `/opengraph-image` |
| `lib/site.ts` | `siteUrl` (Vercel production domain, else localhost), shared by the layout and the preview picture |
| `photos of projects/` | The user's ORIGINAL photos/videos. Never edit. Gitignored. |
| `PORTFOLIO_QUESTIONS.md` | The first questionnaire (history only) |

## Rules

1. **Accuracy over polish.** Only state facts listed as confirmed in `docs/HANDOFF.md`. If something is unknown, leave it out or ask the user. Never invent numbers, part models, dates, clients or results.
2. **NDA — multispectral analyzer:** never add specific sensors, light sources, wavelengths, client name, year, results, or plots. Current wording is approved.
3. **Darth Vader** is a trademark: keep the title "Star Wars–themed greeter robot" and the trademark note.
4. **ProBuy Inc. / WeldFlow** may be named (user confirmed). Use real photos only for the container; the slide image of a white container is a rendering — don't present it as a photo.
5. **Faces** in photos/videos are OK to publish (user confirmed).
6. **Resume sections:** use certifications freely; education and publications only lightly; **never** show references.
7. Visual language (user decision 2026-12-26, replaces the old emerald look): futuristic glassmorphism "portal" — deep navy-teal background (`bg-ink` + fixed `.ambient` glow), cyan/teal accent (`cyan-300/400`), every page inside the `Portal` frame, `.glass` panels with lit edges, outlined glowing `.btn-glow` buttons, floating `GlassShape`s, Geist, mono kickers. Reuse the classes in `app/globals.css`; don't bring emerald back. Amber stays for awards.
8. Don't put `secrets.h`, `.env` or certificate content from the user's other repos anywhere in this project.
9. Deleting files on the user's Mac may be blocked; if so, tell the user which files to delete.
10. Before finishing: `npm run build` and `npm run lint` pass; check pages at 1440px and 390px width.
