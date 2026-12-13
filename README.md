# Thama Thama Driving School — Website (v7)

Built by Promethic. Plain HTML, CSS and JavaScript: no build step, no backend. Deploys anywhere static
files work, GitHub Pages included. Open any page straight from the folder to preview it.

## Pages
- `index.html` — home: hero video, fleet, services and how-to promos, prices, pass wall, Google reviews,
  WhatsApp booking, branches, FAQ
- `services.html` — "Everything between you and your licence": eight services as photo tiles
- `licence-guide.html` — "How to get your licence": six steps with diagrams, a road-sign quiz,
  testing centres and official NaTIS / gov.za links

## Shared files
- `assets/site.css` — all styles. The first line is the Outfit font, embedded so it works offline.
  Scroll past it to edit styles.
- `assets/site.js` — menu, card carousels, lightbox, price switcher, WhatsApp booking builder and
  road-sign cards
- `assets/fonts/OFL-Outfit.txt`, `assets/fonts/OFL.txt` — font licences. The logo lettering is drawn
  as shapes from Archivo, so no extra font has to load.
- `assets/pre-trip-inspection-checklist.pdf` — the inspection checklist learners download, with
  `assets/pre-trip-preview.jpg` as its picture on the site
- `_old/index-v3.html` — the version before last, for comparison (don't deploy it)

## What changed in v7
- **Your edits are kept** (hero note gone, "I'm closer to", "Questions we get.", pay online, the new
  WhatsApp chat, "learner drivers", and the rest).
- **Mobile hero:** no traffic light.
- **Prices:** every dot is green, including the three on the little car.
- **Inspection checklist (PDF):** one A4 page in the order of the official K53 Code B test: the 20
  key checks outside the car and the 17 inside, each written as the line the learner says out loud.
  The walk-around diagram numbers each stretch of the loop to match the list. Download it from the
  services page, step 5 of the licence guide, the FAQ and the footer. It replaces "study material"
  everywhere, including the full package list. It downloads as `Thama-Thama-inspection-checklist.pdf`.
- **Pick-up:** no more "anywhere in Nelson Mandela Bay". The site now says home, work or campus, and
  the FAQ says "in and around Walmer and Summerstrand".
- **FAQ "What happens if I fail?":** if you fail because of a problem with the school's car or truck,
  they rebook your test and pay for it.

## What changed in v6
- **Look:**
  - **Colours:** softer traffic-light colours, in the logo too, plus soft mint, butter and blush
    section backgrounds.
  - **Fonts:** the Outfit font, with menu links in monospace (a nod to Kevin Powell's site).
- **Desktop heroes:** each hero has a circle, the way Kevin Powell's hero does. The circle holds the
  video or photo, and red, amber and green discs peek out behind it like the logo's crescents. The
  headline overlaps the circle. Phones keep the full-screen video.
- **Whimsy:**
  - an "L" plate sticker on each hero
  - traffic-light dots that count the lessons on each price card
  - a little school car that drives along a road above the footer
  - tilted review cards
  - springy buttons
  - a car that drives across the full-package card when you hover over it
- **Prices:** switch between Code 8 manual, Code 8 automatic and Code 10, and the numbers roll to the
  new amounts. Tapping any card still opens the WhatsApp booking with that option.
- **Google reviews:** 5.0 from 139 reviews of the Summerstrand branch, five short quotes and a
  "Read all reviews on Google" link. These are a snapshot from 13 December 2026, so update the count
  now and then (search `139` in `index.html`).
- **Services page:**
  - removed the "Home" link and the line under the heading
  - removed ID photos, because the school doesn't take them
- **"Licence guide" is now "How to get your licence".** The step road no longer follows you down the page.
- **Content fixes:**
  - **Proof of address:** you can print a bank statement.
  - **Fingerprints and eye test:** they're done before test day, when you book.
  - **"Where learners lose marks":** says "too many times" for stalling, and the pre-trip item is gone.
- **Manoeuvres checked against the official K53 Code B test** (National Road Traffic Act, Notice R.94):
  - **Alley docking:** you reverse in from the starting point, with no driving forward. The whole car,
    mirrors included, must end up inside. You do it to the left and to the right. Touching a pole costs
    your second try.
  - **Parallel parking:** you reverse in, then get up to two more moves without leaving the bay. Left
    and right.
  - **Turn in the road:** exactly three moves (forward with right lock, reverse with left lock, forward
    on the left). A wheel on the boundary line ends the test.
  - **Incline start:** one attempt. Any roll back ends the test.

## ★ BEFORE showing the owner
1. **Testing-centre fees:** I couldn't find an official current fee list for Motherwell, so the guide
   names the fees (booking, issuing, temporary licence) without amounts. The only official Nelson
   Mandela Bay figure I found is the municipal driving-test booking fee: R115 in the 2024/25 tariff
   book, which is out of date. If the owner or the centre gives you the current amounts, add them in
   `licence-guide.html` (search `What you pay the testing centre`).
2. **Prices don't match the board in his own video.** The board says the beginners package is
   Code 8 R4 500 and Code 10 R5 500. The site uses R5 500 / R5 700 / R6 100. Edit in two places:
   - the `TABLE` and `PRICES` objects in `assets/site.js`
   - the starting amounts in the prices section of `index.html`
3. **WhatsApp numbers:** the Summerstrand sign lists 079 229 9361, but the site sends Summerstrand
   bookings to 069 215 8666. Confirm which is which.
4. **Office hours** come from the Summerstrand sign. Check that Walmer keeps the same hours.
5. **"Driving psychology"** wording: let the owner confirm it.
6. **Code 8 manual photo:** check that the white Polo is a manual car.
7. **Banking details** for "How do I pay?" in the FAQ: the answer says "online", but there are no
   account details yet. Add them in `index.html` (search `How do I pay?`).

## Hidden from Google while you pitch
Every page has `<meta name="robots" content="noindex, nofollow">` near the top, so search engines
won't list the site. Anyone with the link can still open it. Once the owner says yes, delete that
line (and the comment above it) in all three HTML files.

## Not uploaded to GitHub
`.gitignore` keeps these out of the repository: `assets/hero.mp4` (77 MB, unused), the
`Claude outputs` screenshots and the `_old` folder.

## Deploy to GitHub Pages
1. New repo, e.g. `thama-thama-site`
2. Upload the three `.html` files and the `assets/` folder (keep the structure; leave out `hero.mp4`
   and `_old/`)
3. Settings → Pages → Deploy from branch → `main` → root
4. Live in about a minute at `https://<username>.github.io/thama-thama-site/`

When approved, point `tt-enterprise.co.za` at it: CNAME file plus DNS A records.

## Before launch
- Delete the old `hero.mp4` (77 MB). The site uses `hero-web.mp4` (7.7 MB).
- The maps, NaTIS, gov.za and Google links only work online.
