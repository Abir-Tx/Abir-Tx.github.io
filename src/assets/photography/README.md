# Photography

Put photos for /photography in this folder (JPEG, PNG, WebP or AVIF). They are resized and
converted at build time, and shown in file-name order, so prefix names with numbers to choose it.

Add alt text and captions in `photos.json` next to them:

```json
{
  "01-sunset.jpg": { "alt": "Sun setting over a river", "caption": "Padma river, 2024" }
}
```

The page stays out of search results and the sitemap until this folder has at least one photo.
