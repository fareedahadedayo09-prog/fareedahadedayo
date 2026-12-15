import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Absolute asset paths keep deep-linked case-study routes working on Vercel and Netlify.
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    target: 'es2020',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 900,
  },
  // The build-time prerender step (`vite build --ssr src/entry-server.tsx`)
  // bundles React instead of externalizing it, so the emitted dist-ssr bundle
  // runs anywhere without CJS/ESM interop surprises. No effect on the client build.
  ssr: {
    noExternal: ['react', 'react-dom', 'react-router', 'react-router-dom'],
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    // Allow the sandbox preview host as well as localhost.
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
})
