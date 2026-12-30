// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://sarisarobotics.pages.dev';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !page.includes('/admin') &&
        !page.includes('/resources/lookup') &&
        !page.includes('/space-robotics') &&
        !page.includes('/underwater-robotics') &&
        !page.includes('/account') &&
        !page.includes('/submit') &&
        !page.includes('/community')
    })
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssTarget: ['chrome120', 'edge120', 'firefox120', 'safari18']
    }
  }
});
