import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://api.openaq.org',
        changeOrigin: true,
        // Borra "/api" y deja pasar "/v3/locations..." limpio
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})