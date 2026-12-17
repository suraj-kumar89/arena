'use client';

import { useEffect } from 'react';

// Every valid form submission goes here. The thank you page fires the conversion.
const THANK_YOU_URL = '/thank-you/';
const UTM_KEYS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
  'keyword', 'matchtype', 'campaignid', 'adgroupid', 'device', 'gclid', 'fbclid',
];

/**
 * Sends the lead to /api/lead, which emails it to the chosen centre
 * (Naranpura, Satellite or Bopal) with all the UTM details.
 * The visitor only moves to the thank you page once this succeeds.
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

  if (!res.ok) {
    throw new Error('Lead submission failed');
  }

  return res.json();
}

export default function LandingScripts() {
  useEffect(() => {
    const ac = new AbortController();
    const on = (el, type, fn) => el.addEventListener(type, fn, { signal: ac.signal });
    const root = document.querySelector('.lp-page');
    window.dataLayer = window.dataLayer || [];

    /* reveal on scroll: career tiles and "who it is for" icons */
    document.documentElement.classList.add('js');
    const revealEls = root.querySelectorAll('.jobs, .who .grid');
    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.2 });
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('in'));
    }

    /* call sheet: pick a centre */
    const sheet = root.querySelector('#sheet');
    root.querySelectorAll('[data-call]').forEach((b) => on(b, 'click', () => sheet.classList.add('on')));
    on(sheet, 'click', (e) => {
      if (e.target === sheet || e.target.hasAttribute('data-close')) sheet.classList.remove('on');
    });

    /* broken thumbnails are removed so the card background shows */
    root.querySelectorAll('img[data-hide-broken]').forEach((img) => {
      if (img.complete && !img.naturalWidth) img.remove();
      else on(img, 'error', () => img.remove());
    });

    /* forms */
    const params = new URLSearchParams(window.location.search);
    root.querySelectorAll('.lead-form').forEach((form) => {
      UTM_KEYS.forEach((k) => {
        let i = form.querySelector(`input[name="${k}"]`);
        if (!i) { i = document.createElement('input'); i.type = 'hidden'; i.name = k; form.appendChild(i); }
        i.value = params.get(k) || '';
      });
      /* honeypot: hidden from people, bots fill it and get ignored */
      if (!form.querySelector('input[name="website"]')) {
        const hp = document.createElement('input');
        hp.type = 'text'; hp.name = 'website'; hp.tabIndex = -1; hp.autocomplete = 'off';
        hp.setAttribute('aria-hidden', 'true');
        hp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
        form.appendChild(hp);
      }
      let msg = form.querySelector('.form-err');
      if (!msg) { msg = document.createElement('p'); msg.className = 'form-err'; msg.setAttribute('role', 'alert'); form.querySelector('button[type=submit]').after(msg); }
      const phone = form.querySelector('[name=phone]');
      on(phone, 'input', () => { phone.value = phone.value.replace(/\D/g, '').slice(0, 10); });
      on(form, 'submit', async (e) => {
        e.preventDefault();
        let ok = true;
        const check = (el, good) => { el.closest('.f').classList.toggle('bad', !good); if (!good) ok = false; };
        const name = form.querySelector('[name=name]');
        check(name, name.value.trim().length > 1);
        check(phone, /^[6-9]\d{9}$/.test(phone.value));
        check(form.querySelector('.centres'), !!form.querySelector('[name=centre]:checked'));
        if (!ok) return;

        const button = form.querySelector('button[type=submit]');
        const label = button.textContent;
        button.disabled = true;
        button.textContent = 'Sending...';
        msg.textContent = '';
        const data = Object.fromEntries(new FormData(form).entries());
        window.dataLayer.push({ event: 'lead_form_submit', course: data.course, centre: data.centre });
        try {
          await sendLead(data);
        } catch (err) {
          button.disabled = false;
          button.textContent = label;
          msg.textContent = 'Something went wrong. Please try again, or call us on the number for your centre.';
          return;
        }
        try {
          sessionStorage.setItem('arena_lead', JSON.stringify({ name: data.name.trim().split(' ')[0], course: data.course, centre: data.centre }));
        } catch (err) { /* storage blocked: the thank you page still works */ }
        window.location.href = THANK_YOU_URL;
      });
    });

    /* student Shorts: a tap plays the video inside its card */
    root.querySelectorAll('.vcard[data-yt]').forEach((card) => {
      on(card, 'click', (e) => {
        const box = card.querySelector('.yt');
        if (box.querySelector('iframe')) return;
        e.preventDefault();
        const f = document.createElement('iframe');
        f.src = `https://www.youtube-nocookie.com/embed/${card.dataset.yt}?autoplay=1&rel=0&playsinline=1`;
        f.allow = 'autoplay; encrypted-media; picture-in-picture';
        f.allowFullscreen = true;
        f.title = 'Student testimonial';
        box.replaceChildren(f);
      });
    });

    return () => { ac.abort(); if (io) io.disconnect(); };
  }, []);

  return null;
}
