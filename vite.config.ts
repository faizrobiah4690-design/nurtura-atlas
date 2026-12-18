import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'lucide-react'],
          'books-science': ['./src/data/books/science-1.ts', './src/data/books/science-2.ts'],
          'books-practice': ['./src/data/books/practice.ts'],
          'books-islamic': ['./src/data/books/islamic.ts'],
          'synthesis-data': [
            './src/data/stages.ts',
            './src/data/playbooks.ts',
            './src/data/convergence.ts',
            './src/data/abiUmmi.ts',
            './src/data/curriculum.ts',
            './src/data/sacredWisdom.ts',
            './src/data/interactiveLabs.ts',
            './src/data/neurobiologyLove.ts',
            './src/data/insightSparks.ts',
            './src/data/audioCatalog.ts',
          ],
        },
      },
    },
  },
});
