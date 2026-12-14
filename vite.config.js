import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative assets + HashRouter make the site compatible with GitHub Pages project URLs.
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
