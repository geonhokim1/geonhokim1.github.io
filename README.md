# geonhokim1.github.io

Personal academic site, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Local

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Updating content

**News**: add a file to `src/content/news/`, e.g. `2026-03-phd-start.md`:

```md
---
date: 2026-03-01
---
Started the integrated M.S./Ph.D. program at UNIST.
```

**Projects**: add a file to `src/content/projects/`:

```md
---
title: Project Title
affiliation: Lab or program, Institution
period: Mar. 2026 to Present
start: 2026-03-01          # sort key, newest first
awards: Optional award line
links:                     # optional
  - label: Paper
    href: https://example.com
draft: true                # optional, hides it from the site
---
One-paragraph description (Markdown).
```

Profile, research interests, honors and education are in `src/data/site.ts`.

## Before publishing

- Photo: strip EXIF, save as `public/profile.jpg`, set `photo: '/profile.jpg'` in `src/data/site.ts`.
- CV: clean PDF metadata, save as `public/cv.pdf`, set `cv: '/cv.pdf'`.
- Keep originals (CV source, notes, photo) in `private/`. It is git-ignored.

## Deploy

Push to `main`. In the repo, set **Settings → Pages → Source** to **GitHub Actions** once.
