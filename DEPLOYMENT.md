# Deploy to existing hosting

The site is plain static HTML, CSS, JavaScript, SVG, PNG, and WebP. Your host needs to serve files over HTTPS. No Node process, database, form service, paid plugin, or subscription is needed on the server. No publication has been performed.

## Prepare the release

1. Confirm rights to use the supplied robot lineup, logo, and sunset artwork publicly, and review the generated flag/Sphere concept image for the intended use. Keep a record of the rights holder, permitted uses, and any required attribution. If rights cannot be established, replace or remove the affected image and its related markup. Add any attribution required by the rights holder; the robot lineup retains the short caption “Illustrative robot imagery.” The unused android emblem and original SVG flags can be removed from the upload assets if no longer needed.
2. Update `site/privacy.html`: identify the responsible legal operator and contact, the actual hosting provider and relevant logging practices, the applicable processing/retention arrangements, and any required privacy disclosures. Replace the preview-status section with the approved operator information. Do not invent a company appointment.
3. Check all social links while signed out and confirm that each points to the intended account. Confirm the Bluesky handle is still `therobotmile.bsky.social` before launch; the earlier chat discussed a possible later switch to the domain handle.
4. Recheck the proposed date, access, permitting route, funding, teams, and partners. Preserve the pending language until there are documented confirmations. The website itself is an expression-of-interest site and must not imply event authorization or sell tickets.
5. Set the completed confirmations in `release.json` to `true`. These entries document completed checks; changing them does not grant rights or approval.
6. Run:

```sh
node scripts/check.mjs
node scripts/build.mjs --release
```

The release command only builds files. It does not publish. It changes indexing directives in `dist/` and adds canonical URLs and a sitemap for `https://therobotmile.com/`. The source stays marked as a preview. Do not use the release command until the checks are complete.

## Upload after the owner authorizes publication

1. Back up the current document root and any host configuration. Retain the backup for rollback.
2. Use the existing host's file manager or SFTP. Identify the document root assigned to **therobotmile.com** (commonly `public_html/`, `www/`, or `htdocs/`; use the host's actual setting).
3. Upload the **contents of `dist/`** into that root. `index.html` must sit at the document root, beside `styles.css`, `app.js`, `privacy.html`, `robots.txt`, `sitemap.xml`, and the `assets/` directory. Do not upload the source project's parent directory, docs, scripts, reference PDF, or a ZIP as the website itself.
4. Preserve unrelated existing content and host-managed files. Replace only the matching website files after backup. If the host's deployment mechanism atomically swaps a directory, use it for the complete `dist/` contents.
5. Enable the host's existing HTTPS certificate for `therobotmile.com` and the preferred `www` redirect. Do not change MX/email records. If DNS already points to the correct host, no DNS change is required. If it does not, obtain the exact destination records from that host; do not guess an IP or nameserver.
6. Confirm the home page and `/privacy.html` return HTTP 200; images load; HTTPS is valid; mobile navigation works; and both inquiry links carry the correct email and subject. Test with your installed email app by opening a draft only—sending is unnecessary. Confirm the intended social profiles open.
7. Roll back by restoring the backed-up website if a material issue appears. Purge any host cache after deployment or rollback if necessary.

## Hosts with a build/publish configuration

If the existing host accepts a source folder, use `node scripts/build.mjs --release` as the build command and `dist` as the publish directory. No install command is required. Configure this only after image rights, privacy details, content checks, and owner publication approval are complete.

## Recommended host configuration

Use the host's supported settings for `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a Content Security Policy restricted to local scripts, styles, and images. A compatible starting policy is `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'self'; frame-ancestors 'none'`. Test it with your host, since host-injected scripts may require adjustment. The page itself needs no inline scripts and no network API access.

Use short caching or revalidation for HTML, CSS, and JS until the host supports versioned filenames. A staging URL must have actual access protection; search-engine directives do not make a site private.
