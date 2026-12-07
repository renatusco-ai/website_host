import { defineConfig } from '@playwright/test';

const clientOrigin = 'http://127.0.0.1:4173';
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  use: { browserName: 'chromium', baseURL: clientOrigin, video: 'off', actionTimeout: 10_000 },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4173 --strictPort',
    url: `${clientOrigin}/app-store-intake`,
    env: { SUPABASE_URL: '', SUPABASE_SERVICE_ROLE_KEY: '', RESEND_API_KEY: '' },
  },
});
