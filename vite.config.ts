import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` makes every asset path relative, so the built site works both
// at https://<user>.github.io/painted-sage/ and later on a custom domain
// without changing anything here.
export default defineConfig({
  plugins: [react()],
  base: './',
});
