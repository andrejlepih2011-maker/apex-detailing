import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Inline JS, fonts and styles so the build also works via file://.
// Public WebP assets stay separate for responsive loading.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
})
