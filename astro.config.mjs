// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://revizestudio.vercel.app',

  vite: {
    plugins: [tailwindcss()]
  },

  // Indonesian keeps the unprefixed URLs (/layanan); English lives under /en (/en/layanan).
  i18n: {
    defaultLocale: 'id',
    locales: ['id', 'en'],
    routing: { prefixDefaultLocale: false }
  },

  integrations: [
    react(),
    sitemap({
      // TODO: remove this filter once placeholder portfolio entries are replaced with real case studies.
      filter: (page) => !page.includes('/portofolio/'),
      i18n: {
        defaultLocale: 'id',
        locales: { id: 'id', en: 'en' }
      }
    })
  ]
});