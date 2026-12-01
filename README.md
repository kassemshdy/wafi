# Wafi

Two linked websites: one for the Wafi Foundation for Human Rights and Sustainable Development, and one for its president, Dr. Anwar Ali Fikry.

A static site with no build step: open `index.html`, or serve the folder with any web server.

```bash
python3 -m http.server 8000
```

- `index.html`: the foundation's site.
- `dr-anwar.html`: Dr. Anwar's personal site.
- Both pages are Arabic by default. English text sits in `data-en` attributes.
- `assets/js/main.js`: language switch, mobile menu, and the `ACTIVITIES` list that fills the activity section.
- `assets/css/style.css`: styles. Brand colours are the variables at the top.
- `assets/img/`: photos taken from the official Instagram account.
- `docs/profile.md`: what we know about Dr. Anwar and the foundation, and the open questions.

To add an activity, add an entry to `ACTIVITIES` in `assets/js/main.js` with a date, an Instagram post id (or a full `url`), and Arabic and English text. Add `f: 1` to show it on the foundation's news list as well.
