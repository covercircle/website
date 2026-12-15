# CoverCircle website (covercircle.in)

Owner: Central India Company (proprietor Mayuresh Sisodiya), centralindiaco6@gmail.com.
Always spell the surname "Sisodiya".

## How this site is served
- GitHub Pages from the `main` branch, root folder. A push to `main` goes live in 1–2 minutes.
- Custom domain `covercircle.in` (file `CNAME`). Domain is verified on the covercircle GitHub account.
- DNS lives in Hostinger (centralindiaco6@gmail.com): four A records for `@` to 185.199.108-111.153,
  `www` CNAME to covercircle.github.io, TXT `_github-pages-challenge-covercircle`.

## Files
- `index.html` home page, `privacy.html`, `terms.html`, `refund.html` legal pages.
- `demo/index.html` live demo with sample data (one DO, 10 advisors, no login, resets on reload). It is BUILT from the app repo:
  do not edit it by hand. Rebuild with `demo/build/build_site_demo.py` (reads the app's `public/index.html` and `demo_mock.js`).
  Calls, SMS and WhatsApp links to sample numbers are blocked in the demo because the numbers are made up.
- `favicon.svg`, `apple-touch-icon.png`, `og-image.png` (WhatsApp/social preview), `robots.txt`, `sitemap.xml`.
- Plain HTML and CSS, no build step. Fonts from Google Fonts only.

## Rules for changes
- Keep the pastel look: navy text #23324a, mint/sky/lavender hero, peach buttons.
- Tagline: "From first meeting to policy issued."
- Prices (owner, final on 15 Dec 2026), per year, plus 18% GST, team plans only: Starter up to 50 advisors Rs 9,999;
  Growth up to 100 Rs 14,999; Pro up to 200 Rs 19,999; Unlimited Rs 25,999. Every plan has every feature, free onboarding,
  free tutorial, customer support. Shown as 4 columns. No single-advisor plan (owner removed it on 15 Dec 2026; maybe later).
  Buying is by WhatsApp till Razorpay is set up. Same plans are in the app (`PRICES`); keep in step.
- The "Log in" button links to https://app.covercircle.in; it is shown now that the pilot app is live.
- Check the page at phone width (390px) and laptop width before pushing.
- Legal pages: show "Last updated" date; owner should have them reviewed by a CA or lawyer.

- Videos: the home page section `#video` shows two cover images (`cover-hi.jpg`, `cover-en.jpg`); a click loads the YouTube
  player (channel @covercircle, company account; Hindi `powXx6QhU-A`, English `l866eexg9DY`). Videos are not stored on the site.
- `googlee83f8e2ffdd331bc.html` is the Google Search Console ownership file. Never delete it.

## Related
- Firebase project `covercircle` (Firestore in asia-south1 Mumbai), owned by centralindiaco6@gmail.com.
- Pilot web app will live at app.covercircle.in (separate repo).
- Free trial shown on the site: 15 days (owner changed it from 8 on 15 Dec 2026). Keep index, terms and refund in step.
