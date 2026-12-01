# Wafi

Website for the **Wafi Foundation for Human Rights and Sustainable Development** (مؤسسة وافي لحقوق الإنسان والتنمية المستدامة) and its president, **Dr. Anwar Ali Fikry**. Arabic first, right to left, with an English switch.

Background on the foundation, Dr. Anwar and Eng. Muammal, plus the editorial rules and fixed spellings, is in `AGENTS.md`, imported at the bottom of this file. Read it before writing any copy.

## Two versions of the site

| | Static site | React site |
|---|---|---|
| Where | Repo root | `website/` |
| Branch | `claude/funny-dijkstra-kli201` (also the repo's default branch) | `react-website` only |
| Stack | Plain HTML, CSS, JavaScript. No build step. | Vite, React 18, React Router |
| Forms | None | Five forms. No server: the visitor sends the message themselves |
| Status | The earlier version, kept as a fallback | **Live** at `https://wafi.halyoon.com` since 1 December 2026. Fully static, no database. |

The `react-website` branch contains both versions. Until the React site replaces the live one, a content change (a new activity, a text fix) has to be made in both places.

## Static site (repo root)

Run it locally:

```bash
python3 -m http.server 8000
```

| File | Purpose |
|---|---|
| `index.html` | Home: hero, mission, programmes, president, legacy, partners, latest six activities, gallery, contact |
| `activities.html` | All activities as a blog list |
| `activity.html?id=<slug>` | One activity: photos, the full post text, Instagram and Facebook links |
| `assets/js/activities.js` | Activity data (`window.WAFI_ACTIVITIES`), newest first |
| `assets/js/main.js` | Language switch, mobile menu, rendering of activity cards and pages |
| `assets/css/style.css` | All styles. Brand colours are the variables at the top. |
| `assets/img/` | Site photos. `assets/img/posts/` holds post images named by post id. `og.png` is the share image. `icon-*.png` and the root `favicon.ico` are the site icons. |
| `_redirects`, `.assetsignore` | Keep `docs/`, the Markdown files and `website/` from being served publicly |

**Bilingual text.** Arabic is in the HTML. English goes in a `data-en` attribute on the same element. That element must contain text only, with no child tags, because the script replaces its text.

**Add an activity.** Add an object at the top of the list in `assets/js/activities.js` and put its images in `assets/img/posts/`. The object's shape is documented in `AGENTS.md`. Download images into the repo; Instagram and Facebook image links expire.

**Programme cards** on the home page link to the activity page that represents each programme. There are no separate programme pages.

## React site (`website/`, branch `react-website`)

```bash
cd website && npm install
```

```bash
npm run dev
```

```bash
npm run build
```

| Path | Purpose |
|---|---|
| `src/data/content.json` | All home-page text in Arabic and English |
| `src/data/activities.json` | The activities, newest first |
| `src/data/forms.json` | The five forms: fields, labels, options |
| `src/data/faq.json` | "Ask Wafi": the questions and their prepared answers |
| `src/data/site.json` | Where form messages go: `whatsapp`, `email`, Instagram and Facebook links |
| `src/forms.js` | Checks a form entry and turns it into an Arabic message |
| `src/pages/` | `Home`, `Activities`, `Activity`, `Services`, `FormPage`, `NotFound` |
| `src/components/` | `Layout` (header, footer, contact band), `PostCard`, `AskWafi` (the bottom bar: a full page on phones, a plain panel above the bar on wider screens; questions open in place to show prepared answers; keyword matching, no AI model), `Crumbs` (the Home link and parent links at the top of inner pages) |
| `src/i18n.jsx` | Language context: `useLang()` gives `t({ar, en})`, `lang`, `toggle` |
| `src/styles.css` | Styles, copied from the static site plus the form styles |
| `scripts/share-pages.mjs` | Runs after the build: writes an HTML file per activity and inner page with its own title, description and share image |
| `wrangler.jsonc` | Tells Cloudflare to serve `dist/` as static files |
| `public/img/` | Photos |

Routes: `/`, `/activities`, `/activities/<slug>`, `/services`, `/services/<form>` where the form is `contact`, `volunteer`, `partnership`, `help` or `session`.

**Forms.** The owner asked for no database: everything is static JSON in the repo. A form is checked in the browser, turned into a short Arabic message, and shown to the visitor, who sends it by WhatsApp or email if `site.json` has a number or address, and otherwise copies it into an Instagram or Facebook message. Nothing is posted to a server or stored. Do not add a backend or database without being asked.

## Deployment

Hosting is Cloudflare Pages in the Halyoon account, connected to this GitHub repo. A push to the deployed branch redeploys automatically.

**Static site (earlier version):** branch `claude/funny-dijkstra-kli201`, no build command, output directory `/`. No longer on the custom domain.

**React site (live at `wafi.halyoon.com`):** a Cloudflare Worker project named `wafi` built from the repo (Workers Builds), serving static files only.

- Branch: `react-website`
- Root directory: `website`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (reads `website/wrangler.jsonc`)

Claude sessions have had no access to the Halyoon Cloudflare account, so deployment settings are changed by the owner in the dashboard.

## Documents

| Path | Contents |
|---|---|
| `AGENTS.md` | Who Wafi, Dr. Anwar and Eng. Muammal are; editorial rules; spellings; open questions |
| `docs/profile.md` | Research notes and social media analysis |
| `docs/share/` | PDFs for the client: two website proposals, and the online services plan in Arabic and English |
| `docs/dataset_*.json` | Raw Instagram and Facebook exports the site was built from |

## Working rules

- **Verify before reporting.** Open the pages at phone and desktop widths in both languages. Nothing should overflow sideways and no image should be broken.
- **Do not invent facts** about the foundation or its people. Unknowns go in the open questions in `AGENTS.md`.
- **Captions are quoted as published.** Never edit a post's text; leave the whole post out if it is unsuitable.
- **No donation details, no partisan content** in site copy. See the editorial rules in `AGENTS.md`.
- **Cache versions.** When an image is replaced under the same file name, raise the `?v=` number where it is referenced so browsers fetch the new file.
- **Keep internal files private.** If a new top-level file or folder is not part of the site, add it to `_redirects` and `.assetsignore`.
- **Commit on the branch the work belongs to** and push only when asked.

@AGENTS.md
