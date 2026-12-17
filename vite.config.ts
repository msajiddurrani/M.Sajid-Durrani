import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: './',
  // Serve only static/ (robots.txt, sitemap.xml) at the site root.
  // public/assets holds source originals and must not be copied to dist.
  publicDir: 'static',
})
