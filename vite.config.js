import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/meet-your-team/',
  build: {
    modulePreload: { polyfill: false },
    chunkSizeWarningLimit: 1000, // silence warning
  },
  server: {
    port: 3000,
    open: false
  }
})
