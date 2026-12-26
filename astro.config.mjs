import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { nav, site } from './src/config/site';

const placeholders = nav.filter((item) => item.comingSoon).map((item) => item.href);

export default defineConfig({
  site: site.url,
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    preact(),
    sitemap({ filter: (page) => !placeholders.includes(new URL(page).pathname) }),
  ],
  vite: { plugins: [tailwindcss()] },
});
