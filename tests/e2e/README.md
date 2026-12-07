# App Store intake browser tests

Run the commands below from `website_host` with Node.js 22.13 or later, npm, and Python 3. Step 2 requires the Renatus workspace’s `docs/app-store-intake/` directory.

```sh
npm ci
npx playwright install chromium
```

## Run the tests

```sh
npx playwright test intake-step-1.spec.js
npx playwright test intake-step-2.spec.js
```

`npx playwright test` runs both specs. Playwright starts Vite on `127.0.0.1:4173` and exercises the React routes `/app-store-intake` and `/renatus-step-2-intake` on that server. Both specs generate the same sample client and reference from a fixed Faker seed. Step 2 signs in, opens the Step 1 submission, completes all five stages and 63 checklist entries, saves to the mocked Supabase staff API, reopens in a fresh browser context, and verifies the handoff summary. It also covers saving and reopening incomplete drafts (including hidden values and repeatable records) across fresh browser contexts, independent references, invalid references, failed saves, older local draft recovery, unauthenticated/unauthorized rejections, concurrent revision conflicts, and mobile operability. The browser mocks the intake, staff session, and Storage requests (validating staff drafts with the server schema), so the suite needs no Supabase credentials and sends no email.

Run `node --test tests/app-store-intake.test.mjs` for the server-side intake tests.

## Verify the staff wizard on a Vercel preview

Provide `INTAKE_PREVIEW_URL`, `VERCEL_OIDC_TOKEN`, `INTAKE_STAFF_EMAIL`, `INTAKE_STAFF_PASSWORD`, and `INTAKE_TEST_REFERENCE` through a secure environment. Use a short-lived token and an authorized staff account. Use a dedicated sample intake reference because the preview smoke test saves sample policy notes and the Legal stage to Supabase.

```sh
npx playwright test --config tests/preview/playwright.config.js
```

The test first checks that a guest receives HTTP 401. It then signs in and reopens the intake using the staff session cookie in the same Playwright request context. It checks the deployed staff API and leaves submission data untouched.

## Move an open prototype draft

The deployed wizard reopens Supabase drafts by Step 1 reference. If a draft is only in the old wizard's browser tab, keep that tab open on its original origin. Sign in there, open the matching intake reference, review and apply the local draft, then choose **Save** and confirm it was saved to Supabase. Open the same reference on `/renatus-step-2-intake` and check the saved stage and values. If the old tab cannot reach the intake API, keep it open and copy the outstanding answers into the authenticated website wizard before closing it.

## Record the demos

```sh
RECORD_DEMO=1 npx playwright test intake-step-1.spec.js
RECORD_DEMO=1 npx playwright test intake-step-2.spec.js
```

Successful runs save `demo-recordings/intake-step-1.webm` or `demo-recordings/intake-step-2.webm` at 1440 × 900. The recordings show a macOS-style cursor and a ring on each click. Step 2 types the sample values at a slower pace for the recording. Each run replaces only the clip for the selected step. Normal runs leave those files alone and write their test artifacts to `test-results/`. Both directories are ignored by Git.
