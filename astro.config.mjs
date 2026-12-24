import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://miportafolio-mu-three.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
