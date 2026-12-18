import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Garde les petites images en fichiers séparés plutôt que dans le HTML et le JavaScript
    assetsInlineLimit: 0,
  },
})
