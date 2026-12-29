import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanInviteToken, validateIntakePayload } from '../api/app-store-intake/_lib.js';
import { handleSubmitIntake } from '../api/app-store-intake/index.js';
import { restoreIntakeDraft } from '../src/data/appStoreIntake.js';

const SESSION_ID = '11111111-2222-4333-8444-555555555555';
const TOKEN = 'abcdefghijklmnopqrstuvwxyzABCDEF0123456789_-';
const INVITE_ID = '22222222-3333-4444-8555-666666666666';
const CLIENT_ID = '33333333-4444-4555-8666-777777777777';
const env = {
  SUPABASE_URL: 'https://supabase.example.test',
  SUPABASE_SERVICE_ROLE_KEY: 'test-service-key',
  RATE_LIMIT_SALT: 'test-salt',
};

function payload(extra = {}) {
  return {
    sessionId: SESSION_ID,
    submissionVersion: 2,
    assets: [],
    answers: {
      legalName: 'Summit Fitness Pty Ltd',
      brandNameMatchesLegalName: true,
      contactName: 'Sam Fitness',
      contactEmail: 'sam@example.test',
      contactPhone: '0412 345 678',
      appName: 'Summit',
      appSummary: 'Members follow guided workouts and browse the class timetable.',
    },
    ...extra,
  };
}

/** A fake Supabase REST API. `verify` is what verify_client_intake_invite returns. */
function mockSupabase(t, { verify = [], missingColumns = false } = {}) {
  const calls = { inserts: [], redeemed: [], verified: [] };
  t.mock.method(globalThis, 'fetch', async (input, init) => {
    const url = new URL(input);
    if (url.pathname === '/rest/v1/rpc/intake_check_and_increment_rate_limit') return Response.json(true);
    if (url.pathname === '/rest/v1/rpc/verify_client_intake_invite') {
      calls.verified.push(JSON.parse(init.body).p_token);
      return Response.json(verify);
    }
    if (url.pathname === '/rest/v1/rpc/redeem_client_intake_invite') {
      calls.redeemed.push(JSON.parse(init.body).p_token);
      return Response.json(verify);
    }
    if (url.pathname === '/rest/v1/intake_app_store_submissions' && init.method === 'GET') return Response.json([]);
    if (url.pathname === '/rest/v1/intake_app_store_submissions' && init.method === 'POST') {
      const row = JSON.parse(init.body);
      calls.inserts.push(row);
      if (missingColumns && ('invite_id' in row || 'client_id' in row)) {
        return Response.json(
          { code: 'PGRST204', message: "Could not find the 'client_id' column", details: null, hint: null },
          { status: 400 },
        );
      }
      return Response.json({ ...row, id: 'submission-reference', created_at: '2026-12-13T00:00:00Z' });
    }
    assert.fail('Unexpected service request: ' + url.pathname);
  });
  return calls;
}

async function submit(body) {
  const result = {};
  const res = {
    status(code) { result.status = code; return this; },
    json(json) { result.json = json; },
    end() {},
  };
  await handleSubmitIntake({ method: 'POST', body, headers: {} }, res, env);
  return result;
}

test('only a plausible token is kept from ?invite=', () => {
  assert.equal(cleanInviteToken(TOKEN), TOKEN);
  assert.equal(cleanInviteToken('short'), null);
  assert.equal(cleanInviteToken("abc'; drop table clients; --".padEnd(40, 'x')), null);
  assert.equal(cleanInviteToken(undefined), null);
  assert.equal(validateIntakePayload(payload({ invite: TOKEN })).data.invite, TOKEN);
  assert.equal(validateIntakePayload(payload({ invite: 'nope' })).data.invite, null);
});

test('a valid link saves the invite and client from Renatus OS, then uses the link up', async (t) => {
  const calls = mockSupabase(t, { verify: [{ invite_id: INVITE_ID, client_id: CLIENT_ID, form: 'app_store' }] });
  const result = await submit(payload({ invite: TOKEN, client_id: 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee' }));
  assert.equal(result.status, 200);
  assert.equal(result.json.linked, true);
  assert.equal(calls.inserts.length, 1);
  assert.equal(calls.inserts[0].invite_id, INVITE_ID);
  assert.equal(calls.inserts[0].client_id, CLIENT_ID, 'the client comes from the invite, never the body');
  assert.deepEqual(calls.redeemed, [TOKEN]);
});

test('a bad, used or expired link still saves the form, unlinked', async (t) => {
  const calls = mockSupabase(t, { verify: [] });
  const result = await submit(payload({ invite: TOKEN }));
  assert.equal(result.status, 200);
  assert.equal(result.json.linked, false);
  assert.ok(!('invite_id' in calls.inserts[0]) && !('client_id' in calls.inserts[0]));
  assert.deepEqual(calls.redeemed, []);
});

test('a link for another form is not used for the App Store intake', async (t) => {
  const calls = mockSupabase(t, { verify: [{ invite_id: INVITE_ID, client_id: CLIENT_ID, form: 'build' }] });
  const result = await submit(payload({ invite: TOKEN }));
  assert.equal(result.json.linked, false);
  assert.ok(!('client_id' in calls.inserts[0]));
});

test('before migration 20261213_03 the form saves without the link columns', async (t) => {
  const calls = mockSupabase(t, {
    verify: [{ invite_id: INVITE_ID, client_id: CLIENT_ID, form: 'app_store' }],
    missingColumns: true,
  });
  const result = await submit(payload({ invite: TOKEN }));
  assert.equal(result.status, 200);
  assert.equal(calls.inserts.length, 2);
  assert.ok(!('client_id' in calls.inserts[1]));
});

test('no link: nothing is checked and the response is unchanged', async (t) => {
  const calls = mockSupabase(t);
  const result = await submit(payload());
  assert.equal(result.status, 200);
  assert.ok(!('linked' in result.json));
  assert.deepEqual(calls.verified, []);
});

test('a draft keeps its link across a reload', () => {
  const saved = JSON.stringify({ sessionId: SESSION_ID, answers: {}, assets: [], invite: TOKEN });
  assert.equal(restoreIntakeDraft(saved).invite, TOKEN);
  assert.equal(restoreIntakeDraft(JSON.stringify({ sessionId: SESSION_ID, invite: 'x' })).invite, '');
});
