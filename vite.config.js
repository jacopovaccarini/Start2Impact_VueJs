import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // Percorsi relativi: il sito è pubblicato su GitHub Pages in /Start2Impact_VueJs/
  base: './',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    // GitHub Pages pubblica dalla cartella docs/
    outDir: 'docs',
    emptyOutDir: true
  }
})
