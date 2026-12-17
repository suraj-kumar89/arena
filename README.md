# Arena Animation landing pages (Next.js)

Two pages:

| Page | URL |
|---|---|
| Video editing course landing page | `/lp/video-editing-course-ahmedabad/` |
| Thank you page | `/lp/thank-you/` |

Both pages are set to noindex and have no site navigation.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000/lp/video-editing-course-ahmedabad/
npm run build && npm start
```

Needs Node.js 20 or newer. The lead email uses a server route, so host it on a Node.js server or Vercel (not as a static export).

## Before going live

1. **Lead emails.** Every form submission is emailed to the centre the visitor picks:
   - Naranpura: naranpuraarena@gmail.com
   - Satellite: arenashyamal@gmail.com
   - Bopal: bopalarena@gmail.com

   The email has the name, mobile, course, centre, time (IST), all UTM details (source, medium, campaign, term/keyword, content), Google Ads ValueTrack fields if present (keyword, matchtype, campaignid, adgroupid, device), gclid, fbclid, the full landing page URL and the referrer.
   The visitor only moves to the thank you page after the email is sent. If sending fails, the form shows an error and the visitor stays on the page.
   **Set up SMTP before going live:** copy `.env.example` to `.env.local` (or add the same variables in Vercel) and fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `MAIL_FROM`. `LEAD_CC` is optional, for a copy of every lead.
   The centre addresses are set in `app/api/lead/route.js` (`CENTRE_EMAILS`).
   In local development without SMTP, the email is printed in the terminal instead of being sent.
2. **Google Tag Manager.** Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_GTM_ID`. Use one container for both pages.
3. **Conversions.** Fire the Google Ads conversion and the Meta Lead event in GTM on the custom event `lead_thank_you`. It fires once per form submission, never on a refresh or a direct visit.
   The landing page also pushes `lead_form_submit` when a valid form is sent.

## Where things are

- `app/lp/video-editing-course-ahmedabad/page.jsx` and `landing.css`: landing page
- `app/lp/thank-you/page.jsx` and `thank-you.css`: thank you page
- `components/LandingScripts.jsx`: form checks, sending the lead, redirect, call sheet, scroll animations, student videos
- `app/api/lead/route.js`: emails each lead to the chosen centre
- `components/ThankYouScripts.jsx`: personalised thank you text and the conversion event
- `public/lp/logos/`: placement company logos
- `public/arena-logo.png`: Arena logo

## Student videos

Each YouTube Short is one card in the "Student stories" section of `page.jsx`. To add one, copy a card and change the video ID in `data-yt`, `href` and the thumbnail URL.

Each page's CSS is scoped to its own wrapper (`.lp-page`, `.ty-page`), so the two pages never clash.
