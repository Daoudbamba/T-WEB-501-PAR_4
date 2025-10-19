import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      components: path.resolve(__dirname, 'src/components'),
      scenes: path.resolve(__dirname, 'src/scenes'),
      services: path.resolve(__dirname, 'src/services'),
      stores: path.resolve(__dirname, 'src/services/stores'),
      security: path.resolve(__dirname, 'src/services/security'),
      routes: path.resolve(__dirname, 'src/routes'),
      assets: path.resolve(__dirname, 'src/assets'),
    },
  },
})
