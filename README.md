# Surf's Up Cannabis: "Paper Surf" redesign concept

A redesign concept for [surfsupcannabis.com](https://surfsupcannabis.com/), a locally owned adult-use dispensary at 770 Gallivan Blvd in Dorchester, Massachusetts. This repo holds the built static site. The preview is served from GitHub Pages and is marked noindex.

## The idea

The shop is named after a 1980 punk record, "No Surfin' in Dorchester Bay", and its logo is a Dorchester three-decker. So the site is built the way a punk flyer is built: cut, torn and taped. The three-decker stands on an island of cannabis plants, a wave breaks across the page, and every section is a torn sheet of paper lying on the next one.

## The design

- **Kept from the brand:** the Surf's Up badge and script, the oxblood, cream, sky, pink, lime, mustard and orange palette, the old Dorchester photos, the polaroids, and the plain, friendly way the shop talks.
- **Layers:** a moving island, sea and sun in the hero that shift with scroll and pointer. Cut-outs stand on their cards and cross from one section into the next. Photos sit on tape and paper stacks.
- **Four styles, one system:**
  - Surrealism for the scenes: a parking lot that runs into the sea, a payphone in the surf, a book that turns into a wave.
  - Mixed media brutalism for the type, the ransom note record title, the hard shadows and the torn edges.
  - Glass panels only where there is a picture behind them worth seeing.
  - Utilitarian layouts for hours, limits, directions and tables.
- **Motion:** a transparent island film, sea and pool water loops, a pinned timeline of 770 Gallivan Blvd, section reveals, parallax, card and menu hovers, and a light that runs across the footer wordmark. All of it stops for visitors who ask for reduced motion.
- **Phones:** the order button and the menu stay in the header, stories swipe sideways, and the films are lighter files.

## Pages

| Section | Pages |
|---|---|
| Home | `/` |
| Shop | `/shop/` with the live menu, and eight categories: flower, pre-rolls, vapes, edibles, concentrates, tinctures and accessories under `/shop/`, plus `/apparel/` |
| Visit | `/visit/`, `/contact/`, `/faq/` |
| About | `/about/` |
| Inside Scoop | `/blog/` with 14 articles: the 8 on the current site and 6 new guides |
| Legal | `/privacy-policy/`, `/terms-conditions/`, `/accessibility/` |

All 17 pages on the current site keep their addresses, so nothing needs a redirect. Every page can be reached from the main menu or the footer.

## Search

Each page has its own title, description, canonical address, share picture and one structured data block. There is a sitemap index, a robots file and an `llms.txt`. The new pages answer questions people ask before they visit: hours, parking, buses, first visits, labels, terpenes, edibles, storage and the state's purchase limits. Each new guide lists its sources.

## Pictures

- **The shop's own:** the record photo by Kathy Chapman, the Gremies photo, the history photos of 770 Gallivan Blvd and the Neponset Drive-In, the polaroids and the store photos. None of them was retouched with AI, and no real person was altered.
- **Made for this concept:** the island, the sea and water, the category cut-outs, the page scenes and the guide art are AI generated. Every generated picture file carries the IPTC "trainedAlgorithmicMedia" label. None of them shows a real product, package or person.

## Massachusetts rules in the build

- A 21 and over gate on every page.
- "Please Consume Responsibly", the state warnings and the FDA statement in the footer.
- No prices, discounts or product claims in the page copy. The live menu comes from the shop's own ordering system.
- No health or effect claims in the new copy.

## For the shop to confirm

- Holiday hours, the bus directions and the exit directions on the visit page.
- The purchase limits and other state rules quoted in the guides, read in December 2026.
- The loyalty section, against the state's advertising rules.
- The photos to keep, and the rights to the stock and archive pictures.

## Build

Run `node src/build.mjs` from the source workspace. The output has no dependencies and uses page-relative links, so it can be served from any folder.
