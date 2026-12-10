# Hazem Zidan — Personal Portfolio

Personal site of Hazem Zidan, Software Developer & Product Engineer and Head of Technology at EDUZAH.

Live: https://portfolio-hazem-zidan.vercel.app

## Stack

- Next.js (App Router, static generation) + React + TypeScript
- Tailwind CSS v4
- No UI or animation libraries — motion is CSS plus one IntersectionObserver
- Deployed on Vercel

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # typecheck + lint + production build
```

## Structure

```
src/
  app/                 routes: /, /projects, /projects/[slug], sitemap, robots, OG image
  components/          UI components (home sections, cards, header…)
  data/                all site content — projects, experience, skills, education, site info
  content/projects/    optional long-form case studies
public/images/projects/<slug>/   project screenshots
docs/ADDING_PROJECTS.md          how to add a project
```

## Adding a project

See **[docs/ADDING_PROJECTS.md](docs/ADDING_PROJECTS.md)**. In short: add an object to
`src/data/projects.ts`, drop screenshots in `public/images/projects/<slug>/`, set
`visibility: "published"`.
