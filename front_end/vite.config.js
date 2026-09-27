import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/backend': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/backend/, ''),
      },
      '/auth': 'http://localhost:8080',
      '/register': 'http://localhost:8080',
      '/getall': 'http://localhost:8080',
      '/getProduct': 'http://localhost:8080',
      '/addProduct': 'http://localhost:8080',
      '/update': 'http://localhost:8080',
      '/delete': 'http://localhost:8080',
      '/search': 'http://localhost:8080',
      '/cart': 'http://localhost:8080',
      '/orders': 'http://localhost:8080',
      '/api': 'http://localhost:8080',
      '/oauth2': 'http://localhost:8080',
      '/login/oauth2': 'http://localhost:8080'
    }
  }
})
