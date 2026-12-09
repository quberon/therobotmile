# The Robot Mile website

A responsive, editable static website prepared for **therobotmile.com**. It is an unpublished preview. No account, payment, domain change, or hosting purchase has been made.

## Open the website

For a quick offline preview, open **preview.html** in a browser. It embeds the homepage assets and links to the included privacy page. You can also open `site/index.html` directly. All site content, images, navigation, and email links use relative paths. For the most representative test, use the local server:

```sh
node scripts/serve.mjs
```

Open **http://127.0.0.1:4173/**. Press Ctrl+C in the terminal to stop. If that port is in use, run `PORT=4174 node scripts/serve.mjs` on macOS/Linux. Node.js 20 or later is sufficient. There is no dependency installation and no running backend required for hosting.

## Edit and build

- `site/index.html`: page copy, proposed program, contact email, social URLs, race diagram, and section structure.
- `site/styles.css`: colors, typography, spacing, responsive layouts, and motion.
- `site/app.js`: mobile navigation and the team and sponsor email inquiry outlines.
- `site/privacy.html`: privacy information and contact.
- `site/assets/`: supplied artwork and logo, the generated international flag scene, self-hosted font, and favicon. The earlier SVG flags and android emblem remain available as unused editable alternatives.
- `release.json`: records the checks needed for a public-release build.
- `scripts/`: local preview, integrity checks, and packaging into `dist/`.

```sh
node scripts/check.mjs
node scripts/build.mjs
node scripts/preview.mjs
```

The build copies the editable `site/` folder into `dist/`. The supplied `dist/` is a review build with search indexing disabled. **A noindex tag and robots.txt are not access control.** Keep review copies local or behind your host's real password protection.

The code uses semantic HTML, CSS, and vanilla JavaScript. No framework lock-in, remote font loading, analytics, tracking scripts, external UI library, or package downloads. The Barlow Condensed display font is self-hosted under the SIL Open Font License, included in assets/barlow-OFL.txt. Body fonts use the visitor's device, so their exact letterforms may vary.

## What works

Sticky navigation and a keyboard-operable mobile menu; anchor links; native event-status disclosure; all eight supplied/confirmed social destinations; team and sponsor inquiry panels; editable email outlines; encoded `mailto:` links; clipboard copying with a selection fallback; privacy page; and reduced-motion support. Closing an inquiry clears its text and returns focus to the initiating link.

The race animation follows a short detour through a black **Autonomy challenge** zone. The target lap distance includes the detour. The international invitation pairs a direct invitation to teams in Las Vegas during CES week 2027 with a smaller image of US, Chinese, and EU flags in front of the Sphere. The invitation highlights photo opportunities and the potential for viral clips. The supplied logo is used in the header, contact section, and privacy page without changing its colors. The separate US promoter section has been removed.

Without JavaScript, the navigation remains available and each inquiry link opens a directly addressed email. No inquiry is submitted by the site. The visitor reviews and sends through their email app. No data is stored by this frontend.

## Public release

Follow **DEPLOYMENT.md**. Before release, clear the supplied image/brand rights, update the operator and privacy details, check the social destinations, and recheck event status. The robot lineup retains the short caption “Illustrative robot imagery.” Asset-rights records remain in CONTENT-SOURCES.md. The build remains blocked for public-release mode until the requested confirmations are recorded. The local review build remains available at all times.

No sourced venue photos, satellite imagery, Google Earth screenshots, or the proposal PDF are included in the website or its upload folder. The generated Sphere scene is a concept illustration. The race diagram is an original abstract schematic, not a site plan. See IMAGE-PROMPT.txt for the generated image's prompt and creation record.

## Future formats

The navigation and sections can accommodate new competition formats. Add a section before the contact area and link it from the navigation. Keep distinct rules, eligibility, safety requirements, and confirmed/proposed status per format. The existing mile remains a proposed pilot; no event calendar or confirmed Event structured data is emitted.

See **CONTENT-SOURCES.md** for content provenance and social verification limits, and **QA.md** for the test record.
