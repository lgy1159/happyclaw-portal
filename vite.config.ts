import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5174,
    proxy: {
      // Monitor 服务代理
      '/api/monitor': {
        target: 'http://localhost:8090',
        rewrite: (path) => path.replace(/^\/api\/monitor/, '/api'),
      },
      // Guardian 网关代理
      '/api/guardian': {
        target: 'http://localhost:9090',
        rewrite: (path) => path.replace(/^\/api\/guardian/, ''),
      },
      // Pool 号池代理
      '/api/pool': {
        target: 'http://localhost:9091',
        rewrite: (path) => path.replace(/^\/api\/pool/, '/api'),
      },
    },
  },
})
