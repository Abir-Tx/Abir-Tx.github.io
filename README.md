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
- **Projects:** `src/content/projects.yaml`. `featured: true` also shows a project on the home page.
- **Blog posts:** one `.mdx` file each in `src/content/blog/`. See [Write a blog post](#write-a-blog-post).
- **Photos:** drop images into `src/assets/photography/`; see the README there for captions.
- **Name, links, email, navigation, CV:** `src/config/site.ts`. To publish a CV, add the PDF to `public/cv/` and set `cv` to its path.

## Write a blog post

Add `src/content/blog/my-post.mdx`. The file name becomes the address, `/blog/my-post/`.

```mdx
---
title: My post
summary: One or two sentences for cards, feeds and search results.
publishedAt: 2026-12-26
tags: [linux, networking]
---

Standard Markdown goes here.

<Callout type="warning" title="Back up first">
`type` is `note`, `tip` or `warning`. No import is needed.
</Callout>
```

| Field | Required | Use |
| --- | --- | --- |
| `title`, `summary`, `publishedAt` | yes | Dates are `YYYY-MM-DD`. |
| `updatedAt` | no | Shown next to the publish date. |
| `tags`, `category` | no | Tags drive the filters on `/blog`. |
| `draft` | no | `true` keeps the post out of the built site. `npm run dev` still shows it. The file is still public in this repository. |
| `featured` | no | Adds a badge and a flag in the JSON. |
| `canonicalUrl` | no | Address of the original, if first published elsewhere. |
| `heroImage` | no | Image path relative to the post, such as `./my-post.jpg`. |

Leave out fields you don't use. Empty or misspelled fields fail the build. Obsidian `[[wikilinks]]` don't work here.

## Use posts in other apps

These files are generated on every build and contain no drafts.

| Address | Content |
| --- | --- |
| `/api/blog.json` | Array of post metadata, newest first |
| `/api/blog/<slug>.json` | One post's metadata and its body as `html` |
| `/rss.xml` | RSS with full posts |
| `/feed.json` | JSON Feed 1.1 with full posts |

To show the latest posts on another page, put this where the list should appear:

```html
<script async src="https://abir-tx.github.io/embed/latest-posts.js" data-limit="3" data-tag="linux"></script>
```

`data-limit` is 1 to 20 and defaults to 5. `data-tag` is optional.

## Releases

Each minor or major version gets an annotated tag, such as `v0.2.0`, with a one-line description.

The footer shows `version` from `package.json`. Change it with `npm version <new version> --no-git-tag-version`, which updates the lockfile too.

## Move to another host

1. Change `url` in `src/config/site.ts`.
2. On GitHub Pages, set the custom domain in the repository settings. On your own server, point Nginx or Caddy at `dist/`.
3. GitHub Pages lets other sites read `/api/` and the feeds. On your own server, send `Access-Control-Allow-Origin: *` for `/api/`, `/feed.json` and `/rss.xml`, or the embed stops working on other sites.
