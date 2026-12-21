import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, 'src'),
      },
    },
    server: {
      fs: {
        strict: true,
        allow: [
          path.resolve(import.meta.dirname, 'index.html'),
          path.resolve(import.meta.dirname, 'src'),
          path.resolve(import.meta.dirname, 'public'),
        ],
      },
    },
  };
});
