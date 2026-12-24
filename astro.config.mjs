import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://elerivero.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
