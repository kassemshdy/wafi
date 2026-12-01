# Wafi

Website for the Wafi Foundation for Human Rights and Sustainable Development and its president, Dr. Anwar Ali Fikry.

A static site with no build step: open `index.html`, or serve the folder with any web server.

```bash
python3 -m http.server 8000
```

- `index.html`: the home page, Arabic by default. English text sits in `data-en` attributes.
- `activities.html`: all activities as a blog list.
- `activity.html?id=…`: one activity, with its photos, the full post text and links to the original Instagram and Facebook posts.
- `assets/js/activities.js`: the activity data (titles, summaries, captions, image paths, social links).
- `assets/js/main.js`: language switch, mobile menu, and rendering of the activity cards and pages.
- `assets/css/style.css`: styles. Brand colours are the variables at the top.
- `assets/img/posts/`: photos downloaded from the Instagram and Facebook posts, named by post id.
- `docs/profile.md`: what we know about Dr. Anwar and the foundation, and the open questions.
- `docs/share/`: PDFs to share with Dr. Anwar and the foundation.

To add an activity, add an entry at the top of the list in `assets/js/activities.js` and put its images in `assets/img/posts/`.

## React version

A React rebuild of the site, with working forms, is in `website/`. See `website/README.md`.


