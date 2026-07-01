import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/korea-geo-quiz/',
  build: {
    outDir: 'docs'
  },
  plugins: [react()],
})
