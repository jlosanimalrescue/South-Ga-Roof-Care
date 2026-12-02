// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/**
 * Configurable site URL. Set SITE_URL in the Netlify environment once the
 * final production domain is selected. Falls back to the Netlify subdomain.
 */
const SITE_URL = process.env.SITE_URL ?? 'https://southgeorgiaroofcare.netlify.app';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
