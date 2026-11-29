// Astro settings for the AI Village website.
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.aivillagecommunity.com',
  // Keep the same addresses as the Framer site (no trailing slash, e.g. /goa-edition).
  trailingSlash: 'never',
  build: {
    // Each page becomes its own .html file (goa-edition.html), which plain web hosting
    // such as GoDaddy can serve at /goa-edition. Final hosting rules are set in Phase 5.
    format: 'file',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
