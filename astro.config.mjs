// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://clearsky9.github.io',
  base: '/clearsky-blog',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  image: {
    layout: 'constrained',
  },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light-high-contrast',
        dark: 'github-dark',
      },
      defaultColor: false,
      wrap: false,
    },
  },
});
