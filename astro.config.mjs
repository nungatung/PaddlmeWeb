// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Required by @astrojs/sitemap to emit absolute URLs.
  site: 'https://www.paddlme.com',

  integrations: [
    sitemap({
      // /success is a noindex thank-you page; keep it out of the sitemap.
      filter: (page) => !page.includes('/success'),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
