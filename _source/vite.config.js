import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, existsSync } from 'fs'

// Local preview builds with a relative base. The GitHub Pages publish build passes
// VITE_BASE=/in-the-ocean-restaurant/ so deep links resolve, and the postbuild step
// writes a 404.html copy of index.html so the host serves the app for any route.
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'spa-404',
      closeBundle() {
        if (existsSync('dist/index.html')) copyFileSync('dist/index.html', 'dist/404.html')
      },
    },
  ],
  build: { target: 'es2019', assetsInlineLimit: 0 },
  base: process.env.VITE_BASE || './',
})
