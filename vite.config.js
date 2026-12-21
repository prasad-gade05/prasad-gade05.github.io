import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Dev only: GitHub Pages serves public/blogs/<slug>/index.html for
// /blogs/<slug>/ URLs, but Vite dev's SPA fallback returns the React
// index.html (homepage) instead. Rewrite those directory requests to
// the explicit index.html so blog pages test locally at their real URLs.
function serveBlogIndexInDev() {
  return {
    name: 'serve-blog-index-in-dev',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.method === 'GET' && req.url) {
          const match = req.url.match(/^(\/blogs\/[a-z0-9-]+\/)(\?.*)?$/)
          if (match) {
            const indexPath = path.join(__dirname, 'public', match[1], 'index.html')
            if (fs.existsSync(indexPath)) {
              req.url = `${match[1]}index.html${match[2] ?? ''}`
            }
          }
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), serveBlogIndexInDev()],
  base: '/',
  resolve: {
    dedupe: ['react', 'react-dom']
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react') || id.includes('react-icons')) {
              return 'icons-vendor';
            }
            // Keep skinview3d and its bundled three.js together (they're tightly coupled)
            if (id.includes('skinview3d')) {
              return 'skinview-vendor';
            }
            if (id.includes('react-pdf') || id.includes('pdfjs-dist')) {
              return 'pdf-vendor';
            }
            if (id.includes('framer-motion')) {
              return 'animation-vendor';
            }
            return 'vendor';
          }
        }
      }
    },
    chunkSizeWarningLimit: 800
  }
})
