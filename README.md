# abir-tx.github.io

Personal and research site of Mushfiqur Rahman Abir, built with Astro, TypeScript and Tailwind CSS.

## Develop

Needs Node 22.23.4 or later.

```bash
npm install
npm run dev      # local server
npm run check    # type and content checks
npm run build    # static output in dist/
```

Every push to `main` builds and deploys to GitHub Pages.

## Edit content

- **Publications:** one file each in `src/content/publications/`. The body is the abstract. Leave out any field you cannot verify.
- **Research themes:** `src/content/research-areas.yaml`
- **Name, links, email, navigation, CV:** `src/config/site.ts`. To publish a CV, add the PDF to `public/cv/` and set `cv` to its path.

## Move to another host

1. Change `url` in `src/config/site.ts`.
2. On GitHub Pages, set the custom domain in the repository settings. On your own server, point Nginx or Caddy at `dist/`.
