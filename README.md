# Jason Nuttle — Portfolio Website

[Visit the website](https://nuttlejason.com)

A lightweight, static portfolio showcasing work across art, engineering, fabrication, electronics, and interactive design. The website explores play as an interface: instead of a conventional navigation menu, seven tangram pieces assemble into recognizable silhouettes.

## Explore the site

- **Homepage:** Interactive SVG tangram navigation. Rearrange the pieces to discover different figures; labels automatically fit their shapes.
- **Projects:** A photographic archive of work, with individual project pages and filters for featured work and project categories.
- **About:** A short biography, an animated tangram, and links to other creative work.
- **Tangram:** A playable puzzle deck. Drag, rotate, and flip pieces to recreate silhouettes, reveal solutions, and cycle through puzzles.

The interfaces adapt to different screen sizes, support keyboard interaction, and respect reduced-motion preferences.

## How it works

Built with HTML, CSS, SVG, vanilla JavaScript, and Node.js build scripts. No frontend framework, database, runtime API, or external JavaScript dependencies are required.

The site uses a single Markdown source for its written content and visual identity. Project settings, descriptions, media references, biography, external links, fonts, and colors can be updated without editing individual page templates.

| File or folder | Purpose |
| --- | --- |
| [content/website.md](content/website.md) | Master content, project settings, typography, palette and aesthetic direction |
| `content/media/projects/<slug>/` | Original project photos, animations and videos |
| `dist/` | Site shell, styles, interactions and generated pages |
| `dist/tangram-shapes.js` | Shared tangram geometry |
| `scripts/` | Content parsing, generation and validation |

## Run locally

Use Node.js 22 or later:

```sh
npm run build
npm run check
```

Serve `dist/` using a local static web server. The build generates the About and project pages, theme CSS, and public project media. Checks validate metadata, routes, media references, JavaScript syntax, and project filtering.

## Update content

Edit [content/website.md](content/website.md) and place original media in the corresponding project folder. Projects have editable settings tables for dates, tags, featured status, and draft/hidden visibility. Detailed editing and media naming conventions are documented in the master Markdown file.

GitHub Pages automatically builds, validates, and deploys changes pushed to `main`. Vercel is also configured to serve the same static output. Do not edit generated About/project pages or theme CSS directly. Draft and hidden flags exclude work from the deployed site, not from this public repository.
