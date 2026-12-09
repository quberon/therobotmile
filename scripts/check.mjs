import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const pages = ['index.html','privacy.html'];
let checked = 0;
for (const page of pages) {
  const html = await readFile(path.join(site, page), 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, `${page}: duplicate IDs`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${page}: needs one h1`);
  assert.ok(html.includes('lang="en"') && html.includes('name="viewport"'), `${page}: language and viewport required`);
  for (const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    const [file, fragment] = url.split('#');
    const resolved = path.join(site, file || page);
    await stat(resolved);
    if (fragment) assert.ok((await readFile(resolved, 'utf8')).includes(`id="${fragment}"`), `Broken fragment ${page}: ${url}`);
    checked++;
  }
  for (const tag of html.matchAll(/<img\b[^>]*>/g)) assert.ok(/\balt="/.test(tag[0]), `Image missing alt: ${tag[0]}`);
}
execFileSync(process.execPath, ['--check', path.join(site, 'app.js')]);
const home = await readFile(path.join(site, 'index.html'), 'utf8');
assert.ok(!/<form\b/.test(home), 'This site must not imply a configured submission form.');
assert.equal([...home.matchAll(/data-inquiry="/g)].length, 2, 'Expected team and sponsor inquiry flows.');
for (const value of ['1,609.344','804.672','6:15–6:45 PM','January 8, 2027','November 6, 2026','Illustrative robot imagery.','No affiliation with or endorsement','https://x.com/therobotmile','One mile. One autonomy challenge. Two laps.','AUTONOMY</text>','Inviting international teams.']) assert.ok(home.includes(value), `Missing requirement: ${value}`);
const js = await readFile(path.join(site, 'app.js'), 'utf8');
assert.ok(!/\b(fetch|localStorage|sessionStorage)\s*[.(]/.test(js), 'Unexpected transmission or persistent storage.');
console.log(`PASS: ${pages.length} pages, ${checked} local asset/anchor references, image descriptions, inquiry paths, required status wording, and JavaScript syntax.`);
