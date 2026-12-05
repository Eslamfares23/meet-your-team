import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    modulePreload: { polyfill: false },
    chunkSizeWarningLimit: 1000, // silence warning — will code-split later
  },
  server: {
    port: 3000,
    open: false
  }
})
