import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base so the built site also works from a sub-folder or a static host.
  base: './',
  // The Flutter package sits next to the site; its .dart files are read as ?raw for the code tabs.
  server: { fs: { allow: ['.'] } },
});
