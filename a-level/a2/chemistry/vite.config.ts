import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  root: path.resolve(__dirname, 'app'),
  base: './',
  publicDir: path.resolve(__dirname, 'app/public'),
  plugins: [react()],
  build: {
    outDir: path.resolve(__dirname),
    emptyOutDir: false,
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) return 'vendor';
          if (id.includes('node_modules/gsap') || id.includes('@gsap/react')) return 'motion';
          if (id.includes('node_modules/katex')) return 'math';
          if (id.includes('node_modules/lucide-react')) return 'icons';
          if (id.includes('/data/ch13') || id.includes('/labs/ch13/')) return 'chapter-13';
          if (id.includes('/data/ch14') || id.includes('/labs/ch14/')) return 'chapter-14';
          if (id.includes('/data/ch15') || id.includes('/labs/ch15/')) return 'chapter-15';
          return undefined;
        },
      },
    },
  },
});
