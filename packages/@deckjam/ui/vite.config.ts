/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, searchForWorkspaceRoot } from 'vite'
import { fileURLToPath } from 'node:url'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  server: {
    fs: {
      allow: [
        searchForWorkspaceRoot(import.meta.dirname),
        // O setup do addon pode estar no store do pnpm na raiz do monorepo.
        fileURLToPath(
          new URL('.', import.meta.resolve('@storybook/addon-vitest/vitest-plugin')),
        ),
      ],
    },
  },
  test: {
    projects: [{
      extends: true,
      plugins: [storybookTest({ initialGlobals: { theme: mode === 'stories-dark' ? 'dark' : 'light' } })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: playwright(),
          instances: [{ browser: 'chromium' }],
        },
      },
    }],
  },
}))
