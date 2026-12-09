# Website verification

Tested December 9, 2026 in the ChatGPT in-app browser on macOS, using the local preview server. No emails were sent, no profiles were changed, and no deployment was performed.

## Desktop

- 1440 × 1000 viewport: no horizontal page overflow; navigation, hero, content sections, and footer rendered.
- The supplied logo, robot lineup, generated flag scene, and sunset artwork loaded. The old emblem and separate SVG flags are no longer displayed.
- The animated route passes through the short detour in the black Autonomy Challenge zone. Its distance label explicitly includes the detour.
- The requested sentences and the entire US commercial promoter card were removed. The remaining participation cards use two columns on desktop and one on narrow screens.
- The latest invitation revision uses a 640-pixel flag image beside the copy at 1440 pixels. The visible flag caption and the two requested robot-image sentences are removed. “Bring your team” links to the participation section.
- Main navigation, contact anchor, event status anchor, and return-to-top links worked.
- Browser console inspection returned no errors or warnings during the tested session.
- `previews/desktop.jpg` captures the updated desktop hero. `previews/autonomy-challenge.jpg` and `previews/international-invitation.jpg` capture the revised race and flag sections.

## Mobile and tablet

- 320 × 740, 390 × 844, and 768 × 1024 viewports checked. Final measurements: document width equals viewport width at 320, 390, and 768 pixels.
- Fixed narrow-phone header overflow discovered during testing.
- Mobile menu opens, closes after selecting a destination, and reports its expanded state.
- Enlarged small-screen body copy, status text, and labels. Corrected spaces around headings that reflow when line breaks are hidden.
- Hero and proposed Las Vegas section visually inspected at 390 pixels. The revised race diagram was inspected at narrow-phone and tablet widths. Both remaining inquiry flows were exercised after the update.
- `previews/mobile.jpg` captures the tested mobile hero.
- `previews/international-invitation-mobile.jpg` shows the invitation stacked above the 350-pixel flag image at a 390-pixel viewport. The revised section has no horizontal overflow at 320, 390, 768, or 1440 pixels.

## Inquiry and accessibility behavior

- Team and sponsor links each open the intended inquiry panel and generate a distinct encoded email subject and body addressed to `therobotmile@gmail.com`. The team outline now includes perception, navigation, and decision-making capability.
- Edited outline text, including an ampersand and newline, updates the email URI correctly.
- “Copy outline” reports a successful copy. A manual selection fallback exists for browsers where clipboard access is unavailable.
- Escape closes the panel, clears its text, and returns focus to the initiating link.
- Keyboard focus wraps between the last link and first button in the modal using Tab and Shift+Tab. Added an explicit focus loop after native browser behavior failed the first test.
- Native event-status disclosure closes and reopens.
- Privacy page opens and its return link works.
- HTML contains a skip link, semantic headings, image descriptions, named navigation, and keyboard focus styles.
- Reduced-motion CSS removes the circuit animation and smooth scrolling. This was reviewed in source; an operating-system reduced-motion setting was not toggled during testing.
- Direct email links and a no-JavaScript navigation fallback are present. JavaScript-disabled browsing was not separately simulated.
- No full screen-reader certification or cross-browser/device lab audit is claimed.

## Source and packaging

`node scripts/check.mjs` passes: two pages, 32 local asset/anchor references, image descriptions, two inquiry paths, autonomy wording, required pending-status wording, and JavaScript syntax.

The review build succeeds. File-by-file comparison confirms `dist/` matches `site/`. The public-release build correctly refuses to proceed while the recorded rights, privacy, social-destination, and event-status confirmations remain incomplete. This is a local build safeguard, not an external approval or rights determination.

The homepage preview embeds CSS, JavaScript, the display font, and images. Its privacy link points to the included privacy page. It does not depend on the temporary development server. The revised upload folder is approximately 2.6 MB, including the new flag scene, supplied logo, and self-hosted display font.

The original PDF, venue photograph, and Google Earth route screenshot are absent from the website upload folder. There are no analytics calls, external font requests, fake form submissions, tickets, confirmed-event structured data, or claimed partners.

## Limits before launch

- Real delivery depends on the visitor's installed email app and their decision to send. Mail URIs were verified; no message was sent.
- Social platforms were inaccessible to the public lookup tool. Destinations are based on the earlier setup conversation and the user's direct X-handle confirmation; see CONTENT-SOURCES.md. The owner should verify the intended profile on each platform before launch.
- Image and brand rights remain unconfirmed. Keep this preview private until cleared, or replace the affected imagery.
- Legal operator, hosting practices, and correspondence-retention details need completion in the privacy page before public release.
- Hosting-provider upload and domain/DNS configuration were not tested or changed. Deployment instructions are provider-neutral because the existing provider was not identified.
