
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const HUBSPOT_PORTAL_ID = '248302087';
const HUBSPOT_FORM_ID = '90551473-b23a-4b68-bfd6-c3e380ca6b20';
const HUBSPOT_REGION = 'na2';

const CENTRE_EMAILS = {
  Naranpura: 'naranpuraarena@gmail.com',
  Satellite: 'arenashyamal@gmail.com',
  Bopal: 'bopalarena@gmail.com',
};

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

const esc = (s) =>
  s.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));

function transport() {
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: String(process.env.SMTP_SECURE ?? 'true') === 'true',
      auth: process.env.SMTP_USER
        ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          }
        : undefined,
    });
  }

  if (process.env.NODE_ENV !== 'production') {
    return nodemailer.createTransport({ jsonTransport: true });
  }

  return null;
}

async function submitToHubSpot({
  firstName,
  lastName,
  phone,
  course,
  centre,
  body,
}) {
  const fields = [
    { name: 'firstname', value: firstName },
    { name: 'lastname', value: lastName },
    { name: 'phone', value: `+91${phone}` },
    { name: 'course', value: course },
    { name: 'preferred_centre', value: centre },
  ];

  const context = {
    pageUri: clip(body.page_url, 1000),
    pageName: 'Arena Animation - Video Editing Course',
  };

  if (body.hutk) {
    context.hutk = clip(body.hutk, 100);
  }

  if (body.ipAddress) {
    context.ipAddress = clip(body.ipAddress, 100);
  }

  const response = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_ID}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fields,
        context,
        legalConsentOptions: {
          consent: {
            consentToProcess: true,
            text: 'I agree to be contacted by Arena Animation regarding my counselling request.',
          },
        },
      }),
      signal: AbortSignal.timeout(15000),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error('HubSpot submission failed:', response.status, errorText);
    throw new Error(`HubSpot submission failed: ${response.status}`);
  }
}

async function sendCentreEmail({
  name,
  phone,
  course,
  centre,
  body,
}) {
  const mailer = transport();

  if (!mailer) {
    throw new Error('SMTP is not configured');
  }

  const to = CENTRE_EMAILS[centre];

  const when = new Date().toLocaleString('en-GB', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const leadRows = [
    ['Name', name],
    ['Mobile', `+91 ${phone}`],
    ['Course', course],
    ['Centre', centre],
    ['Submitted', `${when} IST`],
  ];

  const trackRows = TRACKING.map(([key, label]) => [
    label,
    clip(body[key]) || 'Not available',
  ]);

  const pageRows = [
    ['Landing page', clip(body.page_url, 600) || 'Not available'],
    ['Referrer', clip(body.referrer, 600) || 'Direct or not available'],
  ];

  const table = (title, rows) => `
    <h3 style="font:600 15px Arial,sans-serif;margin:22px 0 8px;color:#111">
      ${title}
    </h3>
    <table cellpadding="8" cellspacing="0"
      style="border-collapse:collapse;width:100%;max-width:560px;font:14px Arial,sans-serif">
      ${rows.map(([key, value]) => `
        <tr>
          <td style="border:1px solid #e5e5e5;background:#fafafa;width:200px;color:#555">
            ${esc(key)}
          </td>
          <td style="border:1px solid #e5e5e5;color:#111">
            ${esc(value)}
          </td>
        </tr>
      `).join('')}
    </table>
  `;

  const html = `
    <div style="font:14px Arial,sans-serif;color:#111">
      <p style="font-size:16px;margin:0 0 6px">
        <b>New lead for Arena Animation ${esc(centre)}</b>
      </p>
      <p style="margin:0;color:#555">
        Please call within the hour.
        <a href="tel:+91${phone}">Call +91 ${phone}</a>
      </p>
      ${table('Lead details', leadRows)}
      ${table('Ad and UTM details', trackRows)}
      ${table('Page', pageRows)}
    </div>
  `;

  const text = [
    `New lead for Arena Animation ${centre}`,
    '',
    ...leadRows.map(([key, value]) => `${key}: ${value}`),
    '',
    'Ad and UTM details',
    ...trackRows.map(([key, value]) => `${key}: ${value}`),
    '',
    ...pageRows.map(([key, value]) => `${key}: ${value}`),
  ].join('\n');

  const info = await mailer.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to,
    cc: process.env.LEAD_CC || undefined,
    subject: `New lead: ${name}, ${course}, ${centre}`,
    text,
    html,
  });

  if (info.message && !process.env.SMTP_HOST) {
    console.log('[lead email, dev only]\n', info.message.toString());
  }
}

export async function POST(req) {
  let body;

  try {
    body = await req.json();
  } catch {
    return Response.json(
      { ok: false, error: 'bad_request' },
      { status: 400 }
    );
  }

  // Ignore spam submissions.
  if (clip(body.website)) {
    return Response.json({ ok: true });
  }

  const name = clip(body.name, 80);
  const phone = clip(body.phone, 10);
  const course = clip(body.course, 60) || 'Video Editing';
  const centre = clip(body.centre, 20);

  if (
    name.length < 2 ||
    !/^[6-9]\d{9}$/.test(phone) ||
    !CENTRE_EMAILS[centre]
  ) {
    return Response.json(
      { ok: false, error: 'invalid' },
      { status: 422 }
    );
  }

  const nameParts = name.split(/\s+/);
  const firstName = nameParts.shift() || name;
  const lastName = nameParts.join(' ') || '-';

  // Submit to HubSpot first.
  try {
    await submitToHubSpot({
      firstName,
      lastName,
      phone,
      course,
      centre,
      body,
    });
  } catch (error) {
    console.error('HubSpot lead submission error:', error);

    return Response.json(
      { ok: false, error: 'hubspot_submission_failed' },
      { status: 502 }
    );
  }

  // HubSpot has accepted the lead. Send the existing centre email.
  let emailSent = true;

  try {
    await sendCentreEmail({
      name,
      phone,
      course,
      centre,
      body,
    });
  } catch (error) {
    emailSent = false;
    console.error('Centre lead email failed:', error);
  }

  return Response.json({
    ok: true,
    hubspot: true,
    email_sent: emailSent,
  });
}
