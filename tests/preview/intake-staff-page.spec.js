import { test, expect } from '@playwright/test';

const staffPath = '/renatus-step-2-intake';

async function signIn(page) {
  await page.getByLabel('Staff email').fill(process.env.INTAKE_STAFF_EMAIL);
  await page.getByLabel('Password', { exact: true }).fill(process.env.INTAKE_STAFF_PASSWORD);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByText('Signed in as', { exact: false })).toBeVisible();
}

test('the staff wizard loads on direct navigation and refresh', async ({ page, baseURL }) => {
  const origin = new URL(baseURL).origin;
  await page.route(url => url.origin !== origin, route => route.abort());
  const direct = await page.goto(staffPath);
  expect(direct.status()).toBe(200);
  expect(direct.headers()['x-robots-tag']).toContain('noindex, nofollow');
  await expect(page.getByRole('heading', { name: 'Renatus Step 2 intake' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign in', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeHidden();

  const reload = await page.reload();
  expect(reload.status()).toBe(200);
  await expect(page.getByRole('button', { name: 'Sign in', exact: true })).toBeVisible();
});

test('staff can save a preview sample and reopen it in a fresh browser', async ({ page, browser, baseURL, extraHTTPHeaders }) => {
  const origin = new URL(baseURL).origin;
  const path = `${staffPath}?reference=${encodeURIComponent(process.env.INTAKE_TEST_REFERENCE)}`;
  await page.route(url => url.origin !== origin, route => route.abort());
  await page.goto(path);
  await signIn(page);
  await expect(page.locator('#revision-meta')).toBeVisible();
  await page.getByRole('button', { name: '3. Legal', exact: true }).click();
  const notes = `Preview smoke test ${new Date().toISOString()}`;
  await page.getByLabel('Policy draft or notes').fill(notes);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Draft saved to Supabase.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByText('Signed out.', { exact: true })).toBeVisible();

  const context = await browser.newContext({ baseURL, extraHTTPHeaders });
  try {
    await context.route(url => url.origin !== origin, route => route.abort());
    const reopened = await context.newPage();
    await reopened.goto(path);
    await signIn(reopened);
    await expect(reopened.locator('#revision-meta')).toBeVisible();
    await expect(reopened.getByRole('button', { name: '3. Legal', exact: true })).toHaveAttribute('aria-current', 'step');
    await expect(reopened.getByLabel('Policy draft or notes')).toHaveValue(notes);
  } finally {
    await context.close();
  }
});
