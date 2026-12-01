# Wafi website (React)

The Wafi Foundation site rebuilt in React, with working forms. The older static site at the repo root is unchanged.

Built with Vite, React 18 and React Router. Arabic by default, with an English switch.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

## Pages

| Address | Page |
|---|---|
| `/` | Home |
| `/activities` | All activities |
| `/activities/<slug>` | One activity: photos, full caption, Instagram and Facebook links |
| `/services` | The list of forms |
| `/services/<form>` | A form: `contact`, `volunteer`, `partnership`, `help`, `session` |

## Where things are

- `src/data/content.json`: all home-page text, in Arabic and English.
- `src/data/activities.json`: the activities. Add new ones at the top.
- `src/forms.js`: the form definitions and their validation. The pages and the server both read this file, so a field is defined once.
- `src/pages/`, `src/components/`: the pages and shared pieces.
- `functions/api/submit.js`: receives form submissions.
- `schema.sql`: the table that stores them.
- `public/img/`: photos.

## Deploying on Cloudflare Pages

Project settings:

- Root directory: `website`
- Build command: `npm run build`
- Build output directory: `dist`

`public/_redirects` sends every address to the app, so links to inner pages work when opened directly.

## Making the forms save

The forms post to `/api/submit`. Until a database is connected, a submission shows the visitor an error and saves nothing.

1. Create a D1 database in the Cloudflare account, for example `wafi`.
2. Run `schema.sql` on it (D1 console, or the command below).
3. In the Pages project, open Settings → Bindings and add a D1 binding named `DB` pointing at that database.
4. Redeploy.

```bash
npx wrangler d1 execute wafi --remote --file=schema.sql
```

Optional: set an environment variable `NOTIFY_WEBHOOK` to a webhook address. Each submission then posts a short notice there with the form name and reference number, and no personal details.

To read submissions, query the `submissions` table in the D1 console. There is no admin screen yet.

## Before the forms go public

- Decide who answers each form and how fast.
- The help-request form collects personal details from vulnerable people. Limit who can open the database.
- Spam protection is a hidden field only. Add Cloudflare Turnstile if spam appears.
