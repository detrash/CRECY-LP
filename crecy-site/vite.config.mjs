import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacyPolicy: resolve(__dirname, 'privacy-policy/index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
        termsOfService: resolve(__dirname, 'terms-of-service/index.html'),
        terms: resolve(__dirname, 'terms/index.html'),
      },
    },
  },
});
