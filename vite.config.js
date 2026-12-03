import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Two pages: the classic portfolio (index.html) and the 3D "Modern with AI" edition (modern.html).
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        modern: resolve(__dirname, 'modern.html'),
      },
    },
  },
})
