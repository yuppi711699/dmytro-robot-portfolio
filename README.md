# Dmytro Slootskyi — Embedded & Robotics Portfolio

"From device to cloud." Robots, embedded firmware and connected devices — companion site to the
full-stack / security portfolio (https://dmytro-s-portfolio.vercel.app).

Same stack as the other portfolio: Next.js (App Router), React, Tailwind CSS 4, Framer Motion,
lucide-react, react-icons. Fonts come from the `geist` package (no Google Fonts request at build time).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Where things live

| Path | What |
|---|---|
| `content/profile.ts` | Name, headline, contacts, skills, experience, awards, certifications |
| `content/projects.ts` | All 9 projects: text, role, stack, architecture diagrams, links |
| `content/media.ts` | Photo/video list with sizes (generated from `public/projects`) |
| `public/projects/<folder>/` | Photos, videos and video posters for each project |
| `app/projects/[slug]/page.tsx` | Project detail page (gallery, lightbox, diagram) |

Adding a photo: drop it into the project's folder in `public/projects/`, then add an entry
`{ src, w, h }` to that folder's list in `content/media.ts` (or ask Claude to regenerate the file).

## Deploy to Vercel (free)

1. Push this folder to a new GitHub repository.
2. On vercel.com → Add New → Project → import the repository. Framework preset: Next.js. No env vars needed.
3. Deploy. To pick the address, set the project name (e.g. `dmytro-robotics`) → `dmytro-robotics.vercel.app`.
