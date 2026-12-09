import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwind()],
  optimizeDeps: {
    // Base UI uses CommonJS shims from its nested dependencies.
    include: [
      '@deckjam/ui > @base-ui/react > @base-ui/utils > use-sync-external-store/shim',
      '@deckjam/ui > @base-ui/react > @base-ui/utils > use-sync-external-store/shim/with-selector',
    ],
  },
})
