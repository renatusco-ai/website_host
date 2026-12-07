import { defineConfig } from '@playwright/test';

const required = [
  'INTAKE_PREVIEW_URL',
  'VERCEL_OIDC_TOKEN',
  'INTAKE_STAFF_EMAIL',
  'INTAKE_STAFF_PASSWORD',
  'INTAKE_TEST_REFERENCE',
];
const missing = required.filter(name => !process.env[name]);
if (missing.length) throw new Error(`Missing preview test settings: ${missing.join(', ')}`);

const preview = new URL(process.env.INTAKE_PREVIEW_URL);
if (preview.protocol !== 'https:' || !preview.hostname.endsWith('.vercel.app') || preview.username || preview.password) {
  throw new Error('INTAKE_PREVIEW_URL must be an HTTPS Vercel preview URL.');
}

export default defineConfig({
  testDir: '.',
  timeout: 30_000,
  use: {
    baseURL: preview.origin,
    extraHTTPHeaders: {
      'x-vercel-trusted-oidc-idp-token': process.env.VERCEL_OIDC_TOKEN,
    },
    trace: 'off',
  },
});
