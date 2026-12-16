# Muhammad Vargas Cahyahdi — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS. Fully static, no backend or database. Deploy-ready for Vercel.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also syncs GitHub repositories)
npm start        # serve the production build
```

Requires Node.js 20 or newer.

## Project structure

```
scripts/fetch-repos.mjs      Build-time GitHub sync -> src/data/repos.json
public/cv/                   Put the CV PDF here
src/data/profile.ts          All CV content (name, skills, experience, education)
src/data/site.ts             Site URL, SEO title and description
src/data/repos.json          Last GitHub snapshot (generated, safe to commit)
src/lib/github.ts            Repo types, normalization, browser fallback fetch
src/components/              Navbar, Hero, About, Skills, Experience, Projects, ...
src/app/                     layout (metadata), page, sitemap, robots, icon, OG image
```

## Updating GitHub repositories

Repositories are fetched from `https://api.github.com/users/cale295/repos` every time you run `npm run build` (the `prebuild` script), and saved to `src/data/repos.json`. On Vercel, every deploy refreshes them, so push a commit or click "Redeploy" after creating a new repository.

To refresh the data without a full build: `npm run fetch:repos`.

Fallbacks, in order:

1. If GitHub is unreachable or rate-limited during a build, the previous `src/data/repos.json` is kept.
2. If no snapshot exists yet, the browser fetches the repositories from GitHub directly, with loading, error (with retry), and empty states.

Optional: set `GITHUB_TOKEN` (no scopes needed) in your environment to raise the API rate limit.

Display rules: empty repositories and the `cale295/cale295` profile README repository are hidden; forks are hidden by default and labelled "Fork" when included; repositories without a description show no description text.

## Replacing the CV

Copy your PDF to `public/cv/Muhammad-Vargas-Cahyahdi-CV.pdf` and rebuild. The "Download CV" button is disabled until that file exists. To use another file name, change `cvFile` in `src/data/profile.ts`.

## Before going live

- Set `NEXT_PUBLIC_SITE_URL` to your real domain (see `.env.example`). Until then the canonical URL, Open Graph URL, sitemap, and robots.txt use a placeholder domain.
- Add your CV PDF (above).
