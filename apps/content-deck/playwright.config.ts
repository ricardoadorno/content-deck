import { defineConfig } from '@playwright/test';
export default defineConfig({ testDir: './tests/e2e', use: { baseURL: 'http://localhost:4173', browserName:'chromium' }, webServer: { command: 'pnpm exec vite --host localhost --port 4173 --strictPort', url:'http://localhost:4173', reuseExistingServer:false }, reporter:'list' });
