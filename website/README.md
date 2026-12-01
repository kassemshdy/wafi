# Wafi website (React)

The Wafi Foundation site rebuilt in React. It is fully static: no server code and no database. All content is JSON files in this folder. The older static site at the repo root is unchanged.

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

## Content: JSON files in `src/data/`

Edit these on GitHub and push; the site rebuilds itself.

| File | Holds |
|---|---|
| `content.json` | All home-page text, in Arabic and English |
| `activities.json` | The activities, newest first |
| `forms.json` | The five forms: their fields, labels and options |
| `site.json` | The site's address (`url`), where form messages go (`whatsapp`, `email`), and the Instagram and Facebook links |

Photos are in `public/img/`.

## Share previews

`npm run build` also runs `scripts/share-pages.mjs`. It writes one HTML file per activity and per inner page into `dist/`, each with its own title, description and share image, so a link pasted into WhatsApp, Facebook or X shows that activity's photo and headline. The share image is the activity's first photo. The site's address for these links is `url` in `src/data/site.json`; change it there when the site moves to its own domain.

## How the forms work

Nothing a visitor types is sent to a server or stored.

1. The visitor fills in a form. The page checks it.
2. The page turns the answers into a short Arabic message and shows it.
3. The visitor sends that message themselves.

Which send buttons appear depends on `src/data/site.json`:

- `whatsapp` set (international format, for example `9647700000000`): a "Send on WhatsApp" button opens WhatsApp with the message ready.
- `email` set: a "Send by email" button opens the visitor's mail app with the message ready.
- Neither set (the current state): the visitor copies the message and sends it as a direct message on Instagram or Facebook.

**To do:** put the foundation's WhatsApp number or email in `site.json`. Until then the forms work, but through copy and paste.

## Deploying on Cloudflare

`wrangler.jsonc` tells Cloudflare to serve the built `dist/` folder as static files, with the React app handling inner pages.

Project settings (Workers Builds, connected to this repo):

- Branch: `react-website`
- Root directory: `website`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
