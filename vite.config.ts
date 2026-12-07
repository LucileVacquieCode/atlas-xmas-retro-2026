import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` keeps every asset path relative, so the built site works
// from any sub-path (e.g. https://<org>.github.io/<repo>/) or straight from disk.
export default defineConfig({
  base: './',
  plugins: [react()],
});
