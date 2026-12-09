import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, it } from 'node:test';
import { AI_DECISIONS, AI_DECISIONS_ANCHOR } from '../src/data/content.js';

const root = process.cwd();
const { render } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href);

const href = `/privacy#${AI_DECISIONS_ANCHOR}`;

function assertPrivacySection(html, label) {
  assert.match(
    html,
    new RegExp(`<h2 id="${AI_DECISIONS_ANCHOR}">${AI_DECISIONS.heading}</h2>`),
    `${label} is missing the privacy heading`,
  );
  assert.match(html, /<h3>When you send us an enquiry<\/h3>/, `${label} is missing the enquiry heading`);
  assert.match(html, /<h3>How we use AI in our own work<\/h3>/, `${label} is missing the own-work heading`);
  assert.match(html, /<h3>Systems we build for clients<\/h3>/, `${label} is missing the client heading`);
  assert.match(
    html,
    /<h3>Questions, or a request to talk to a person<\/h3>/,
    `${label} is missing the questions heading`,
  );
  assert.ok(html.includes(AI_DECISIONS.intro), `${label} is missing the section introduction`);
  assert.ok(html.includes('It also explains where we use AI.'), `${label} is missing the lead sentence`);
  assert.ok(html.includes('Option A.'), `${label} is missing enquiry option A`);
  assert.ok(html.includes('Option B.'), `${label} is missing enquiry option B`);
}

function assertTrustLink(html, label) {
  assert.match(html, /<h2>AI and automated decisions<\/h2>/, `${label} is missing the trust heading`);
  assert.ok(html.includes(`href="${href}"`), `${label} is missing the privacy anchor link`);
  assert.ok(html.includes(AI_DECISIONS.trustLink), `${label} is missing the trust link text`);
  assert.ok(html.includes(AI_DECISIONS.trustLead), `${label} is missing the trust explanation`);
}

describe('AI and automated decisions', () => {
  it('renders the privacy headings, anchor, and trust link', () => {
    assertPrivacySection(render('/privacy'), 'privacy render');
    assertTrustLink(render('/trust'), 'trust render');
  });

  it('includes the section in the prerendered privacy and trust HTML', () => {
    const privacy = readFileSync(join(root, 'dist/privacy.html'), 'utf8');
    const trust = readFileSync(join(root, 'dist/trust.html'), 'utf8');
    assertPrivacySection(privacy, 'dist/privacy.html');
    assertTrustLink(trust, 'dist/trust.html');
  });
});
