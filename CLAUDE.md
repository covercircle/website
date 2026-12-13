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
- `favicon.svg`, `apple-touch-icon.png`, `og-image.png` (WhatsApp/social preview), `robots.txt`, `sitemap.xml`.
- Plain HTML and CSS, no build step. Fonts from Google Fonts only.

## Rules for changes
- Keep the pastel look: navy text #23324a, mint/sky/lavender hero, peach buttons.
- Tagline: "From first meeting to policy issued."
- No prices on the site until the owner gives them ("Ask for launch pricing").
- The "Log in" button links to https://app.covercircle.in; it stays hidden until the pilot app is live.
- Check the page at phone width (390px) and laptop width before pushing.
- Legal pages: show "Last updated" date; owner should have them reviewed by a CA or lawyer.

## Related
- Firebase project `covercircle` (Firestore in asia-south1 Mumbai), owned by centralindiaco6@gmail.com.
- Pilot web app will live at app.covercircle.in (separate repo).
