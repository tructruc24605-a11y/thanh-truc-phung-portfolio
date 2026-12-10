import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset paths relative, so the build runs from any host or sub-folder.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { cssCodeSplit: false, assetsInlineLimit: 0 },
})
