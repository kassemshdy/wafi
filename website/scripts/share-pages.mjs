// Runs after the build. Writes one HTML file per activity (and for the main inner pages) with its own
// title, description and share image, so links pasted into WhatsApp, Facebook or X show the right preview.
// Each file is the same app shell; React takes over once it loads.
import fs from 'node:fs';
import path from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const read = (f) => JSON.parse(fs.readFileSync(new URL('../src/data/' + f, import.meta.url)));
const site = read('site.json');
const activities = read('activities.json');
const forms = read('forms.json');
const shell = fs.readFileSync(dist + 'index.html', 'utf8');
const base = site.url.replace(/\/$/, '');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const setMeta = (html, attr, name, value) => {
  const re = new RegExp('<meta ' + attr + '="' + name + '" content="[^"]*">');
  const tag = '<meta ' + attr + '="' + name + '" content="' + esc(value) + '">';
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', tag + '\n</head>');
};

function page(route, { title, description, image, width, height, type }) {
  let html = shell.replace(/<title>[^<]*<\/title>/, '<title>' + esc(title) + '</title>');
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:type', type || 'website');
  html = setMeta(html, 'property', 'og:url', base + route);
  if (image) {
    html = setMeta(html, 'property', 'og:image', base + image);
    html = setMeta(html, 'property', 'og:image:width', width);
    html = setMeta(html, 'property', 'og:image:height', height);
  }
  const file = path.join(dist, route + '.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const brand = 'مؤسسة وافي';
for (const a of activities) {
  const [src, w, h] = a.imgs[0];
  page('/activities/' + a.slug, { title: a.ar[0] + ' | ' + brand, description: a.ar[1], image: src, width: w, height: h, type: 'article' });
}
page('/activities', { title: 'النشاطات | ' + brand, description: 'أخبار ونشاطات مؤسسة وافي لحقوق الإنسان والتنمية المستدامة ورئيسها الدكتورة أنوار علي فكري.' });
page('/services', { title: 'خدماتنا | ' + brand, description: 'نماذج التواصل والتطوع والشراكة وطلب المساعدة والتسجيل في الجلسات التوعوية.' });
for (const f of forms) page('/services/' + f.id, { title: f.title.ar + ' | ' + brand, description: f.intro.ar });

// The home page gets its address too.
fs.writeFileSync(dist + 'index.html', setMeta(shell, 'property', 'og:url', base + '/'));
console.log('share pages written:', activities.length + 2 + forms.length);
