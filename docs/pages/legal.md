# Page: Legal (privacy, terms, data deletion)

## Summary

Three public pages that Renatus's Meta app links to (Instagram, Messenger and WhatsApp for clients). Meta needs a privacy policy URL, a terms URL and data deletion instructions before App Review, so these must stay live, public and indexable. They also cover the enquiry and intake forms this site already runs.

## Routes

| Path | Component | Copy |
|------|-----------|------|
| `/privacy` | `src/pages/Legal.jsx` | `LEGAL_PAGES['/privacy']` in `src/data/legal.js` |
| `/terms` | `src/pages/Legal.jsx` | `LEGAL_PAGES['/terms']` |
| `/data-deletion` | `src/pages/Legal.jsx` | `LEGAL_PAGES['/data-deletion']` |

Layout: `Layout` (Navbar + Footer). Linked from the footer base row. In `src/data/seo.js` (so `npm run build` writes `privacy.html`, `terms.html`, `data-deletion.html` with their own titles) and in `public/sitemap.xml`.

## Editing

- Edit copy in `src/data/legal.js`, not in JSX. A section is `{ heading, blocks }`; a block is a paragraph string or `{ list: [...] }`.
- `COMPANY` holds the legal details. Anything unknown is `TO_CONFIRM`, which the page shows highlighted as "To be confirmed". Replace it, never delete it silently.
- Change `LEGAL_UPDATED` whenever the meaning of a page changes.
- Voice: plain Australian English, no em dashes.

## Decisions (10 Dec 2026, Lark)

- One template for all three pages, copy in a data file, matching the rest of the site.
- Retention set as drafts for Shaun to confirm: enquiries 2 years after last contact; tokens until expiry or disconnect; deletion within 30 days of a request.
- Connected-account messages are kept until the business (or the person who messaged it) asks us to delete them, also after a disconnect (Shaun, 28 Dec 2026). Before that the pages said 12 months at most, and deletion within 30 days of a disconnect. Renatus OS does the same: `docs/pages/admin.md`, Meta connect.
- The AI model provider for replies is left as "To be confirmed" until it is chosen. It must be named before AI replies go live for any client.
- No advertising or analytics cookies are claimed because the site loads none. Add a section if that changes.

## Still to confirm before Meta App Review

Company details are confirmed (Shaun, 10 Dec 2026): Renatus Pty Ltd, ABN 66 665 657 349, 14 Larnock Avenue, Pymble NSW 2073, 0418 267 573.


- The AI model provider and where it processes data.
- The "In your Renatus app: Settings, then Connected accounts" step on `/data-deletion` describes the connect screen that is not built yet. Build it, or change the step, before submitting.
- A lawyer's read of `/terms`.
