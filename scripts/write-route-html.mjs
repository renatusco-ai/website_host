import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { PAGES, pageUrl } from '../src/data/seo.js';

const dist = join(process.cwd(), 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

function fill(html, page) {
  const title = escape(page.title);
  const description = escape(page.description);
  const url = escape(pageUrl(page.path));

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
}

for (const page of PAGES) {
  const html = fill(template, page);
  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, `${page.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// Emit unlisted standalone route HTML with pre-JS noindex, nofollow and canonical stripped
const UNLISTED_PAGES = [
  {
    path: '/app-store-intake',
    title: 'iOS App Store Onboarding Intake | Renatus',
    description: 'Share your business details, branding and app idea with Renatus before kickoff.',
  },
  {
    path: '/renatus-step-2-intake',
    title: 'Renatus Step 2 Intake | Renatus',
    description: 'Renatus staff access for App Store intake and submission preparation.',
  },
];

for (const page of UNLISTED_PAGES) {
  const html = fill(template, page)
    .replace(
      /(<meta name="robots" content=")[^"]*(")/,
      '$1noindex, nofollow$2',
    )
    .replace(/\s*<link rel="canonical"[^>]*>\s*/g, '\n    ');
  const file = join(dist, `${page.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
