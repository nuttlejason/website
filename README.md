# Jason Nuttle — Portfolio Website

This repository contains the source for Jason Nuttle's personal portfolio website: a lightweight, static site built around an interactive tangram interface.

The site presents projects spanning art, engineering, fabrication, electronics, and interactive work. Instead of a conventional navigation menu, the homepage assembles seven tangram pieces into different figures. Individual pieces act as links to Projects, About, Tangram, Instagram, and 3D Models.

A separate Tangram page turns the same visual system into a playable puzzle deck, and project pages are generated from Markdown so new work can be added without editing page templates by hand.

The site is built with plain HTML, CSS, SVG, JavaScript, and Node.js build scripts. It has no runtime framework, database, API, or external JavaScript dependencies.

## Project structure

- `content/about.md` — source content for the About page
- `content/projects.md` — master Markdown document for every project
- `content/media/projects/<slug>/` — original project media, one folder per project
- `dist/` — authored site shell plus generated public website and media
- `scripts/build-projects.mjs` — generates About and project pages
- `scripts/project-content.mjs` — parses the master document and validates metadata and media
- `scripts/check-site.mjs` — validates routes, assets, JavaScript, and project output
- `dist/tangram-shapes.js` — shared tangram geometry
- `dist/app.js` — homepage tangram navigation
- `dist/tangram.js` — playable tangram interface

## Building and checking the site

Node.js 22 or later is recommended.

```bash
npm run build
npm run check
```

`npm run build` regenerates the About and project pages from the Markdown source.

`npm run check` verifies the generated pages, JavaScript syntax, local links, media references, and project metadata.

The finished website is served directly from `dist/`. GitHub Pages automatically runs the build and checks, then deploys this directory on each push to `main`. Vercel is also configured to build the same output. Never edit generated project pages or media in `dist/projects/` or `dist/media/projects/`; these are recreated on every build.

## Homepage tangram

The homepage uses seven SVG tangram pieces as the primary navigation interface. On each assembly, the pieces form one of several silhouettes and animate into position.

Labels are positioned and scaled dynamically to stay within each piece. The layout responds to screen size and respects the user's reduced-motion preference.

## Tangram puzzles

The Tangram page at `/tangram/` turns the same seven-piece system into an interactive puzzle.

Players can:

- drag pieces to move them
- rotate pieces in 45-degree increments
- flip the parallelogram
- cycle through a shuffled deck of silhouettes
- reveal solutions by moving cards to the discard pile
- reset the pieces without changing the current puzzle
- use keyboard controls instead of pointer input

The puzzle geometry and interaction are implemented entirely with local SVG, CSS, and JavaScript.

## Editing the About page

Edit:

```
content/about.md
```

The first level-one heading becomes the page title. After editing, rebuild the site with:

```bash
npm run build
```

The About page also includes an animated tangram that cycles through the site's different silhouettes.

## Adding or editing projects

All projects live in [`content/projects.md`](content/projects.md). Each repeated
metadata block starts with three hyphens followed by `slug:`, and ends with
three hyphens. The Markdown immediately after it is the project body. Add a new
block at the end of the document; no template or HTML changes are needed.

```markdown
---
slug: example-project
title: Example project
date: 2026-07-15
date_label: July 2026
tags: Art, Engineering
featured: false
draft: true
hidden: false
thumbnail: /media/projects/example-project/thumbnail.jpg
---

**Medium:** Aluminum, custom electronics

Project introduction.

## Process

Text with **bold**, *italic*, `code`, and [links](https://example.com).

![Finished project](/media/projects/example-project/thumbnail.jpg)

![Design details](/media/projects/example-project/photo-01.jpg)

[Watch the project](/media/projects/example-project/video-01.mp4)
```

- **`slug`**: the permanent URL, e.g. `/projects/example-project/`. Use lowercase
  letters, numbers, and hyphens; each slug must be unique.
- **`title`**, **`date`**, **`date_label`**: the displayed title and date.
  Dates may use `YYYY`, `YYYY-MM`, or `YYYY-MM-DD`. An empty date places
  a project at the end of the listing. Projects are sorted newest first.
- **`tags`**: comma-separated categories: Engineering, Art, Code, Fabrication,
  Interactive, Experiment.
- **`featured`**: `true` includes a public project in the Featured filter.
- **`draft`**: `true` keeps an unfinished project out of the published site.
- **`hidden`**: `true` archives a completed project without deleting it.
- **`thumbnail`**: listing image; every public project needs a thumbnail in
  its own media folder. Draft or hidden projects may have no thumbnail.
- Optional **`source_order`** breaks same-date ties; **`source`** records the
  original project URL for reference.

A project is public only when both `draft` and `hidden` are `false`.
Otherwise its page and media are not included in the generated website, even
at their direct URLs. Its source remains in GitHub; these controls are not
access controls for a public repository.

Project filters support shareable URLs such as `/projects/?type=Art` and
`/projects/?type=Featured`.

## Project media

Store original files in the folder matching the project slug:
`content/media/projects/example-project/`.

Use lowercase filenames and preserve the actual file type:

| File | Purpose |
| --- | --- |
| `thumbnail.jpg` | Required listing photo; may also be referenced in the page |
| `photo-01.jpg`, `photo-02.jpg` | Additional photos |
| `animation-01.gif` | Animated image |
| `video-01.mp4` | Video |
| `video-01-poster.jpg` | Optional video-specific still image |

JPEG, PNG, WebP, and AVIF are accepted for still images. Number files with
at least two digits, starting at 01. An explicit poster is used when present;
otherwise a local video uses the project's thumbnail as its poster. The same
thumbnail file may be used in the listing, project body, and as a video poster
without duplicating the asset.

In Markdown, reference a media file using its public path:
`/media/projects/example-project/photo-01.jpg` (not the source folder path).

Images, GIFs, videos, and text appear in the order specified in the Markdown.
Adding a file to the source folder alone does **not** add it to the page.
Only explicitly referenced media and the required thumbnail/video posters
are copied to `dist/media/projects/` during the build. A standalone Markdown
link to a local MP4 renders as a native video player. Images load lazily.

### Publishing a project

1. Add/edit the project block in `content/projects.md`.
2. Upload media into `content/media/projects/<slug>/` and add the desired
   Markdown references. The thumbnail may be referenced in the body as well.
3. When ready, set both `draft: false` and `hidden: false`.
4. Commit the Markdown and media changes to GitHub. GitHub Pages automatically
   rebuilds and publishes validated changes on `main`.

For a local preview, run `npm run build && npm run check` and serve the
generated `dist/` directory. Validation covers metadata, unique slugs, media
names and references, featured filters, generated routes, and the exclusion of
draft/hidden projects.

## Technology

The site intentionally keeps its technical stack small:

- HTML
- CSS
- JavaScript
- SVG
- Node.js build scripts
- Markdown content

There are no browser-side package dependencies, runtime APIs, or external application services required to serve the site.
