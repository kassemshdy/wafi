# Wafi

Website for the Wafi Foundation for Human Rights and Sustainable Development and its president, Dr. Anwar Ali Fikry.

A static site with no build step: open `index.html`, or serve the folder with any web server.

```bash
python3 -m http.server 8000
```

- `index.html`: the whole site on one page, Arabic by default. English text sits in `data-en` attributes.
- `assets/js/main.js`: language switch, mobile menu, and the `ACTIVITIES` list that fills the activity section.
- `assets/css/style.css`: styles. Brand colours are the variables at the top.
- `assets/img/`: photos taken from the official Instagram account.
- `docs/profile.md`: what we know about Dr. Anwar and the foundation, and the open questions.

To add an activity, add an entry to `ACTIVITIES` in `assets/js/main.js` with a date, the Instagram post id (`id`), the Facebook post link (`fb`), and Arabic and English text. Either link can be left out.
