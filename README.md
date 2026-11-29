# Jason Nuttle — Portfolio

[Visit the website](https://nuttlejason.com). A static portfolio for art, engineering and interactive work, organized around a playable tangram.

## Edit the site

- [content/website.md](content/website.md) — master content, project settings, About, links, fonts, palette and aesthetic direction.
- `content/media/projects/<slug>/` — original project media.
- `dist/` — site shell, interaction code and generated output.
- `scripts/` — build and validation.

Use Node.js 22 or newer:

```sh
npm run build
npm run check
```

Serve `dist/` for a local preview. GitHub Pages builds, validates and deploys on pushes to `main`. Edit the master Markdown and original media, not generated About/project pages or theme CSS. Draft/hidden flags exclude work from the deployed site, not from this public repository.
