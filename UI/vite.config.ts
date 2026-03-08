import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    // Allow the JUCE WebBrowserComponent to load the page without CORS issues.
    cors: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
