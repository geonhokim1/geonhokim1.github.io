# geonhokim1.github.io

Source for my personal academic website: **https://geonhokim1.github.io**

I am an undergraduate student in Computer Science and Engineering at UNIST and a research intern at [CoCoLab](https://sites.google.com/view/unist-cocolab).

## How it is built

- [Astro](https://astro.build) static site with no client-side JavaScript
- Deployed to GitHub Pages by GitHub Actions on every push to `main`

## Where things live

```
src/data/site.ts          Profile, links, research interests, honors, education
src/content/news/         One Markdown file per news item
src/content/projects/     One Markdown file per project
src/pages/index.astro     Page layout
src/styles/global.css     Colors and typography
public/                   Profile photo, link preview image, favicon
```

## Updating content

Add a news item as `src/content/news/2027-03-phd-start.md`:

```md
---
date: 2027-03-01
---
Started the integrated M.S./Ph.D. program at UNIST.
```

Add a project as `src/content/projects/<name>.md`:

```md
---
title: Project Title
affiliation: Lab or program, Institution
context: Funding program or collaborators (optional)
period: Mar. 2027 to Present
start: 2027-03-01
links:
  - label: Paper
    href: https://example.com
draft: true
---
One paragraph description.
```

`draft: true` keeps an entry off the site. Entries are sorted newest first.

## Local development

Requires Node.js 22.12 or later.

```sh
npm install
npm run dev       # preview at http://localhost:4321
npm run build     # output in dist/
```

## License

The text and photo on this site are © Geonho Kim. All rights reserved.
