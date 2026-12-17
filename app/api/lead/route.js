import nodemailer from 'nodemailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* Each centre's leads go to that centre's inbox only. */
const CENTRE_EMAILS = {
  Naranpura: 'naranpuraarena@gmail.com',
  Satellite: 'arenashyamal@gmail.com',
  Bopal: 'bopalarena@gmail.com',
};

/* Tracking fields shown in the email, in this order. */
const TRACKING = [
  ['utm_source', 'UTM source'],
  ['utm_medium', 'UTM medium'],
  ['utm_campaign', 'UTM campaign'],
  ['utm_term', 'UTM term (keyword)'],
  ['utm_content', 'UTM content'],
  ['utm_id', 'UTM ID'],
  ['keyword', 'Keyword'],
  ['matchtype', 'Match type'],
  ['campaignid', 'Campaign ID'],
  ['adgroupid', 'Ad group ID'],
  ['device', 'Device'],
  ['gclid', 'Google click ID (gclid)'],
  ['fbclid', 'Meta click ID (fbclid)'],
];

const clip = (v, n = 300) => String(v ?? '').trim().slice(0, n);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function transport() {
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: String(process.env.SMTP_SECURE ?? 'true') === 'true',
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
  }
  if (process.env.NODE_ENV !== 'production') {
    // Local development without SMTP: the email is printed to the terminal instead of sent.
    return nodemailer.createTransport({ jsonTransport: true });
  }
  return null;
}

export async function POST(req) {
  let body;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: 'bad_request' }, { status: 400 }); }

  // Hidden honeypot field: real visitors never fill it, bots do.
  if (clip(body.website)) return Response.json({ ok: true });

  const name = clip(body.name, 80);
  const phone = clip(body.phone, 10);
  const course = clip(body.course, 60) || 'Video Editing';
  const centre = clip(body.centre, 20);

  if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone) || !CENTRE_EMAILS[centre]) {
    return Response.json({ ok: false, error: 'invalid' }, { status: 422 });
  }

  const to = CENTRE_EMAILS[centre];
  const when = new Date().toLocaleString('en-GB', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

  const leadRows = [
    ['Name', name],
    ['Mobile', `+91 ${phone}`],
    ['Course', course],
    ['Centre', centre],
    ['Submitted', `${when} IST`],
  ];
  const trackRows = TRACKING.map(([k, label]) => [label, clip(body[k]) || 'Not available']);
  const pageRows = [
    ['Landing page', clip(body.page_url, 600) || 'Not available'],
    ['Referrer', clip(body.referrer, 600) || 'Direct or not available'],
  ];

  const table = (title, rows) => `
    <h3 style="font:600 15px Arial,sans-serif;margin:22px 0 8px;color:#111">${title}</h3>
    <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:560px;font:14px Arial,sans-serif">
      ${rows.map(([k, v]) => `<tr><td style="border:1px solid #e5e5e5;background:#fafafa;width:200px;color:#555">${esc(k)}</td><td style="border:1px solid #e5e5e5;color:#111">${esc(v)}</td></tr>`).join('')}
    </table>`;

  const html = `
    <div style="font:14px Arial,sans-serif;color:#111">
      <p style="font-size:16px;margin:0 0 6px"><b>New lead for Arena Animation ${esc(centre)}</b></p>
      <p style="margin:0;color:#555">Please call within the hour. <a href="tel:+91${phone}">Call +91 ${phone}</a></p>
      ${table('Lead details', leadRows)}
      ${table('Ad and UTM details', trackRows)}
      ${table('Page', pageRows)}
    </div>`;

  const text = [
    `New lead for Arena Animation ${centre}`, '',
    ...leadRows.map(([k, v]) => `${k}: ${v}`), '',
    'Ad and UTM details',
    ...trackRows.map(([k, v]) => `${k}: ${v}`), '',
    ...pageRows.map(([k, v]) => `${k}: ${v}`),
  ].join('\n');

  const mailer = transport();
  if (!mailer) {
    console.error('Lead email not sent: SMTP is not configured.');
    return Response.json({ ok: false, error: 'mail_not_configured' }, { status: 500 });
  }

  try {
    const info = await mailer.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to,
      cc: process.env.LEAD_CC || undefined,
      subject: `New lead: ${name}, ${course}, ${centre}`,
      text,
      html,
    });
    if (info.message && !process.env.SMTP_HOST) console.log('[lead email, dev only]\n', info.message.toString());
    return Response.json({ ok: true });
  } catch (err) {
    console.error('Lead email failed:', err);
    return Response.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }
}
