// Receives form submissions (Cloudflare Pages Function) and stores them in the D1 database bound as DB.
import { formById, validate } from '../../src/forms.js';

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  if ((request.headers.get('content-length') || 0) > 20000) return json({ ok: false, error: 'too_large' }, 413);
  let body;
  try { body = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_json' }, 400); }

  const form = formById(body && body.form);
  if (!form) return json({ ok: false, error: 'unknown_form' }, 400);

  // The hidden "website" field is empty for people. Pretend success so spam scripts learn nothing.
  if (body.website) return json({ ok: true });

  const res = validate(form, body.data);
  if (!res.ok) return json({ ok: false, errors: res.errors }, 422);

  if (!env.DB) return json({ ok: false, error: 'not_configured' }, 503);

  const ref = 'W-' + new Date().getUTCFullYear() + '-' + crypto.randomUUID().slice(0, 6).toUpperCase();
  await env.DB.prepare('INSERT INTO submissions (ref, form, lang, name, phone, data, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(ref, form.id, body.lang === 'en' ? 'en' : 'ar', res.clean.name || res.clean.organisation || '', res.clean.phone || '', JSON.stringify(res.clean), new Date().toISOString())
    .run();

  // Optional: tell staff. The message carries no personal details, only the form and the reference.
  if (env.NOTIFY_WEBHOOK) {
    try {
      await fetch(env.NOTIFY_WEBHOOK, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text: 'Wafi website: new ' + form.id + ' submission ' + ref }) });
    } catch (e) { /* the submission is saved either way */ }
  }
  return json({ ok: true, ref });
}

export const onRequest = () => json({ ok: false, error: 'method_not_allowed' }, 405);
