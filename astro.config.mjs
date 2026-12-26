import { existsSync, readdirSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { site } from './src/config/site';

// /photography stays out of the sitemap until it has photos.
const photoDir = './src/assets/photography';
const hasPhotos =
  existsSync(photoDir) && readdirSync(photoDir).some((file) => /\.(jpe?g|png|webp|avif)$/i.test(file));

export default defineConfig({
  site: site.url,
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  markdown: {
    // Code colors follow the site theme through CSS light-dark().
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'light-dark()',
    },
  },
  integrations: [
    mdx(),
    preact(),
    sitemap({ filter: (page) => hasPhotos || new URL(page).pathname !== '/photography/' }),
  ],
  vite: { plugins: [tailwindcss()] },
});
