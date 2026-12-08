import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Adresse der Seite (für Canonical-Links und Sitemap):
// SITE_URL beim Hoster setzen (z. B. https://marco-cavalli.de). Ohne SITE_URL nimmt Netlify automatisch URL.
export default defineConfig({
  site: process.env.SITE_URL || process.env.URL || 'https://marco-cavalli.netlify.app',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !/\/(merkliste|impressum|datenschutz)\/?$/.test(page) })],
});
