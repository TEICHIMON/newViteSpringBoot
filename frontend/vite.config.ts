import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],

  // Multi-entry: each module has its own index.html
  build: {
    outDir: '../backend/src/main/resources/static',
    emptyOutDir: false,  // don't wipe the entire static/ folder on each build
    rollupOptions: {
      input: {
        public: resolve(__dirname, 'src/public/index.html'),
        admin: resolve(__dirname, 'src/admin/index.html'),
        mobile: resolve(__dirname, 'src/mobile/index.html'),
      },
    },
  },

  // Dev server: proxy /api/* to Spring Boot
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
