import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // This tells Vite:
      // "If you see a request to '/api', 
      // secretly forward it to 'http://localhost:5000/api'"
      '/api': {
        target: 'http://localhost:5000', // Your backend server
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})