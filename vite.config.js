import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: ['facturacion.garage-peru.shop', 'fact.garage-peru.shop', 'localhost', '0.0.0.0'],
    strictPort: true,
    watch: {
      usePolling: true
    },
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  },
  build: {
    rollupOptions: {
      output: {
        entryFileNames: `assets/[name]-${new Date().getTime()}.js`,
        chunkFileNames: `assets/[name]-${new Date().getTime()}.js`,
        assetFileNames: `assets/[name]-${new Date().getTime()}.[ext]`
      }
    }
  },
  define: {
    'import.meta.env.VITE_API_URL': JSON.stringify(process.env.VITE_API_URL || 'https://api.garage-peru.shop'),
    'import.meta.env.VITE_API_FACTURACION_URL': JSON.stringify(process.env.VITE_API_FACTURACION_URL || 'https://api.garage-peru.shop/apifactura')
  }
})