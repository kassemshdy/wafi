// The forms are defined in src/data/forms.json. This file checks an entry and turns it into a message.
// Nothing is stored anywhere: the visitor sends the message themselves by WhatsApp, email or social media.
import FORMS from './data/forms.json';

export { FORMS };
export const formById = (id) => FORMS.find((f) => f.id === id);

// Checks an entry against its form. Returns { ok, errors: {field: code}, clean }.
export function validate(form, data) {
  const errors = {}, clean = {};
  for (const f of form.fields) {
    let v = data ? data[f.name] : undefined;
    if (f.type === 'chips') {
      const allowed = f.options.map((x) => x.value);
      v = Array.isArray(v) ? v.filter((x) => allowed.includes(x)) : [];
      if (f.required && !v.length) errors[f.name] = 'required';
    } else if (f.type === 'consent') {
      v = v === true;
      if (f.required && !v) errors[f.name] = 'required';
    } else {
      v = typeof v === 'string' ? v.trim() : '';
      if (f.required && !v) errors[f.name] = 'required';
      else if (v) {
        if (f.type === 'select' || f.type === 'choice') { if (!f.options.some((x) => x.value === v)) errors[f.name] = 'invalid'; }
        else if (f.type === 'tel') { if (!/^\+?[0-9\s-]{7,20}$/.test(v)) errors[f.name] = 'phone'; }
        else if (f.type === 'number') { if (!/^[0-9]{1,3}$/.test(v)) errors[f.name] = 'number'; }
        else if (v.length > (f.max || 2000)) errors[f.name] = 'long';
      }
    }
    clean[f.name] = v;
  }
  return { ok: Object.keys(errors).length === 0, errors, clean };
}

// The entry as a plain-text message, in Arabic, for the foundation's staff to read.
export function toMessage(form, clean) {
  const lines = ['مؤسسة وافي | ' + form.title.ar, ''];
  for (const f of form.fields) {
    const v = clean[f.name];
    if (f.type === 'consent' || v === '' || (Array.isArray(v) && !v.length)) continue;
    const label = (opt) => (f.options.find((x) => x.value === opt) || {}).ar || opt;
    // A phone number is written without spaces, so right-to-left text cannot reorder its groups.
    const text = Array.isArray(v) ? v.map(label).join('، ') : f.options ? label(v) : f.type === 'tel' ? v.replace(/[\s-]/g, '') : v;
    lines.push(f.label.ar.replace(/\s*\(اختياري\)/, '') + ': ' + text);
  }
  return lines.join('\n');
}

// Links that carry the message. Empty when that channel is not set in src/data/site.json.
export function sendLinks(site, form, message) {
  const digits = (site.whatsapp || '').replace(/[^0-9]/g, '');
  return {
    whatsapp: digits ? 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message) : '',
    email: site.email ? 'mailto:' + site.email + '?subject=' + encodeURIComponent('مؤسسة وافي | ' + form.title.ar) + '&body=' + encodeURIComponent(message) : '',
  };
}
