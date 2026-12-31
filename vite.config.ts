import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: ['index.html', 'mentions-legales.html'],
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
