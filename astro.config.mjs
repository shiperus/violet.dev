// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import vercel from '@astrojs/vercel';
import keystatic from '@keystatic/astro';

// https://astro.build/config
export default defineConfig({
  // The live address. Link previews need it; change it here if you connect a domain.
  site: 'https://violet-dev-five.vercel.app',
  output: 'static',
  integrations: [react(), markdoc(), keystatic()],
  adapter: vercel()
});