import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages servira sajt sa https://ivanpavlovic-web.github.io/construction-company/,
// pa produkcijski build mora imati taj base path. U razvoju (npm run dev) ostaje '/'.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/construction-company/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
