import {cp, mkdir, readFile, writeFile, rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const release = process.argv.includes('--release');
const config = JSON.parse(await readFile(path.join(root, 'release.json'), 'utf8'));
if (release) {
  const missing = Object.entries(config.confirmations).filter(([, value]) => value !== true).map(([key]) => key);
  if (missing.length) {
    console.error('Public-release build is blocked until these checks are completed: ' + missing.join(', '));
    process.exit(1);
  }
  const privacy = await readFile(path.join(root, 'site/privacy.html'), 'utf8');
  if (privacy.includes('This is an unpublished website preview.')) {
    console.error('Update privacy.html with the responsible legal operator and hosting/retention details before release.');
    process.exit(1);
  }
}
const output = path.join(root, 'dist');
await rm(output, {recursive:true, force:true});
await mkdir(output, {recursive:true});
await cp(path.join(root, 'site'), output, {recursive:true});
if (release) {
  for (const name of ['index.html','privacy.html']) {
    const file = path.join(output, name);
    let html = await readFile(file, 'utf8');
    html = html.replace('<meta name="robots" content="noindex, nofollow">', '<meta name="robots" content="index, follow">');
    html = html.replace('</head>', `<link rel="canonical" href="https://therobotmile.com/${name === 'index.html' ? '' : name}"></head>`);
    await writeFile(file, html);
  }
  await writeFile(path.join(output, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://therobotmile.com/sitemap.xml\n');
  await writeFile(path.join(output, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://therobotmile.com/</loc></url><url><loc>https://therobotmile.com/privacy.html</loc></url></urlset>\n');
}
console.log(`Built ${release ? 'release' : 'private review'} files in dist/. This command does not upload or publish anything.`);
