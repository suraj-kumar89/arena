'use client';

import { useEffect } from 'react';

/*
 * Conversion: fires once per form submission as the dataLayer event 'lead_thank_you'.
 * Set the Google Ads conversion and the Meta Lead event to fire on this event in GTM.
 * A refresh or a direct visit to this page does not fire it again.
 */
export default function ThankYouScripts() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    let lead = null;
    try {
      lead = JSON.parse(sessionStorage.getItem('arena_lead') || 'null');
      sessionStorage.removeItem('arena_lead');
    } catch (e) { /* storage blocked */ }
    if (!lead) return;

    window.dataLayer.push({ event: 'lead_thank_you', course: lead.course || '', centre: lead.centre || '' });

    const clean = (s) => String(s || '').replace(/[^\p{L} .'-]/gu, '').slice(0, 30);
    const name = clean(lead.name);
    const course = clean(lead.course) || 'your course';
    const centre = clean(lead.centre);

    document.getElementById('ty-title').textContent = name ? `Thank you, ${name}!` : 'Thank you!';
    const t = document.getElementById('ty-text');
    const b = document.createElement('b');
    b.textContent = course;
    t.replaceChildren(
      'Your free career counselling request for ', b,
      ` has been received. A counsellor${centre ? ` from our ${centre} centre` : ''} will call you shortly.`,
    );
    const me = document.querySelector(`.ty-page .loc[data-centre="${centre}"]`);
    if (me) { me.classList.add('me'); me.parentNode.prepend(me); }
  }, []);

  return null;
}
