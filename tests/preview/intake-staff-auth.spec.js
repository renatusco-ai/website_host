import { test, expect } from '@playwright/test';

const staffPath = '/api/app-store-intake/staff';
const sessionPath = staffPath + '/session';
const lookup = {
  params: { reference: process.env.INTAKE_TEST_REFERENCE },
  maxRedirects: 0,
};

test('a staff session is required to reopen a preview intake', async ({ request }) => {
  const guest = await request.get(staffPath, lookup);
  expect(guest.status(), 'A request without a staff session must be denied').toBe(401);

  const signIn = await request.post(sessionPath, {
    data: { email: process.env.INTAKE_STAFF_EMAIL, password: process.env.INTAKE_STAFF_PASSWORD },
    maxRedirects: 0,
  });
  expect(signIn.status(), 'Sign in to the staff API and receive the session cookie').toBe(200);

  try {
    const session = await request.get(sessionPath, { maxRedirects: 0 });
    expect(session.status(), 'The request context should retain the staff session cookie').toBe(200);
    expect((await session.json()).authenticated).toBe(true);

    const reopened = await request.get(staffPath, lookup);
    expect(reopened.status(), 'The signed-in staff account should be able to reopen the intake').toBe(200);
    expect((await reopened.json()).intake.id).toBe(process.env.INTAKE_TEST_REFERENCE);
  } finally {
    await request.delete(sessionPath, { maxRedirects: 0 });
  }
});
