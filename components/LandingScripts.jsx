
'use client';

import { useEffect } from 'react';

// Every valid form submission goes to the thank-you page.
const THANK_YOU_URL = '/thank-you/';

const UTM_KEYS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term',
  'utm_content', 'utm_id', 'keyword', 'matchtype',
  'campaignid', 'adgroupid', 'device', 'gclid', 'fbclid',
];

/**
 * Sends the lead to /api/lead.
 * The API submits to HubSpot and sends an email through Resend.
 */
async function sendLead(data) {
  const hutk = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith('hubspotutk='))
    ?.split('=')
    .slice(1)
    .join('=');

  const res = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...data,
      hutk: hutk || '',
      page_url: window.location.href,
      referrer: document.referrer,
    }),
  });

  let result;

  try {
    result = await res.json();
  } catch {
    throw new Error('Invalid server response');
  }

  if (!res.ok || !result.ok || !result.hubspot) {
    throw new Error(result.error || 'Lead submission failed');
  }

  return result;
}

export default function LandingScripts() {
  useEffect(() => {
    const ac = new AbortController();

    const on = (el, type, fn) => {
      if (el) {
        el.addEventListener(type, fn, { signal: ac.signal });
      }
    };

    const root = document.querySelector('.lp-page');

    if (!root) return;

    window.dataLayer = window.dataLayer || [];

    /* Reveal on scroll */
    document.documentElement.classList.add('js');

    const revealEls = root.querySelectorAll('.jobs, .who .grid');

    let io;

    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.2 });

      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('in'));
    }

    /* Call sheet */
    const sheet = root.querySelector('#sheet');

    root.querySelectorAll('[data-call]').forEach((b) => {
      on(b, 'click', () => sheet?.classList.add('on'));
    });

    on(sheet, 'click', (e) => {
      if (
        e.target === sheet ||
        e.target.hasAttribute('data-close')
      ) {
        sheet.classList.remove('on');
      }
    });

    /* Remove broken thumbnails */
    root.querySelectorAll('img[data-hide-broken]').forEach((img) => {
      if (img.complete && !img.naturalWidth) {
        img.remove();
      } else {
        on(img, 'error', () => img.remove());
      }
    });

    /* Lead forms */
    const params = new URLSearchParams(window.location.search);

    root.querySelectorAll('.lead-form').forEach((form) => {

      // Add UTM tracking fields.
      UTM_KEYS.forEach((k) => {
        let input = form.querySelector(`input[name="${k}"]`);

        if (!input) {
          input = document.createElement('input');
          input.type = 'hidden';
          input.name = k;
          form.appendChild(input);
        }

        input.value = params.get(k) || '';
      });

      // Honeypot spam protection.
      if (!form.querySelector('input[name="website"]')) {
        const hp = document.createElement('input');

        hp.type = 'text';
        hp.name = 'website';
        hp.tabIndex = -1;
        hp.autocomplete = 'off';
        hp.setAttribute('aria-hidden', 'true');

        hp.style.cssText =
          'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';

        form.appendChild(hp);
      }

      // Error message.
      let msg = form.querySelector('.form-err');

      const button = form.querySelector('button[type="submit"]');

      if (!msg && button) {
        msg = document.createElement('p');
        msg.className = 'form-err';
        msg.setAttribute('role', 'alert');
        button.after(msg);
      }

      const phone = form.querySelector('[name="phone"]');

      on(phone, 'input', () => {
        phone.value = phone.value.replace(/\D/g, '').slice(0, 10);
      });

      on(form, 'submit', async (e) => {
        e.preventDefault();

        if (!button || !msg || !phone) return;

        let valid = true;

        const check = (el, good) => {
          const wrapper = el?.closest('.f');

          wrapper?.classList.toggle('bad', !good);

          if (!good) valid = false;
        };

        const name = form.querySelector('[name="name"]');
        const centre = form.querySelector('[name="centre"]:checked');
        const centres = form.querySelector('.centres');

        check(name, !!name && name.value.trim().length > 1);
        check(phone, /^[6-9]\d{9}$/.test(phone.value));
        check(centres, !!centre);

        if (!valid) return;

        const label = button.textContent;

        button.disabled = true;
        button.textContent = 'Sending...';
        msg.textContent = '';

        const data = Object.fromEntries(
          new FormData(form).entries()
        );

        try {
          // Submit to HubSpot and Resend.
          const result = await sendLead(data);

          // Fire conversion only after HubSpot accepts the lead.
          window.dataLayer.push({
            event: 'lead_form_submit',
            course: data.course,
            centre: data.centre,
            hubspot: result.hubspot,
            email_sent: result.email_sent,
          });

          // Email failure must not cause a duplicate lead submission.
          if (!result.email_sent) {
            window.dataLayer.push({
              event: 'lead_email_notification_failed',
              course: data.course,
              centre: data.centre,
            });

            console.error(
              'Lead saved in HubSpot, but centre email notification failed.'
            );
          }

        } catch (err) {
          console.error('Lead submission error:', err);

          button.disabled = false;
          button.textContent = label;

          msg.textContent =
            'Something went wrong while submitting your enquiry. Please try again, or call your selected centre.';

          return;
        }

        // Save lead details for the thank-you page.
        try {
          sessionStorage.setItem(
            'arena_lead',
            JSON.stringify({
              name: data.name.trim().split(' ')[0],
              course: data.course,
              centre: data.centre,
            })
          );
        } catch (err) {
          // Storage blocked; thank-you page still works.
        }

        window.location.href = THANK_YOU_URL;
      });
    });

    /* Student testimonial videos */
    root.querySelectorAll('.vcard[data-yt]').forEach((card) => {
      on(card, 'click', (e) => {
        const box = card.querySelector('.yt');

        if (!box || box.querySelector('iframe')) return;

        e.preventDefault();

        const frame = document.createElement('iframe');

        frame.src =
          `https://www.youtube-nocookie.com/embed/${card.dataset.yt}?autoplay=1&rel=0&playsinline=1`;

        frame.allow =
          'autoplay; encrypted-media; picture-in-picture';

        frame.allowFullscreen = true;
        frame.title = 'Student testimonial';

        box.replaceChildren(frame);
      });
    });

    return () => {
      ac.abort();

      if (io) io.disconnect();
    };
  }, []);

  return null;
}
