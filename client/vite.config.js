import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const srcDir = fileURLToPath(new URL('./src', import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(srcDir) },
  },
  server: {
    port: 5173,
    // Same job as the Vercel rewrite in production: the browser only ever talks to one origin,
    // so the httpOnly auth cookie works without cross-site cookie problems.
    proxy: {
      '/api': { target: 'http://localhost:5050', changeOrigin: true },
    },
  },
});
