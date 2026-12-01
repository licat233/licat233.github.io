import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://licat.xyz';
const API = 'https://api.indexnow.org/indexnow';
const KEY_FILE = '99809c8a-3b39-4181-b4ab-0e0be0d56894.txt';
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, '../..');
const batchFile = process.argv[2];

if (!batchFile) {
  throw new Error('Usage: node submit-indexnow.mjs <indexnow-urls.json>');
}

const key = (await readFile(path.join(repoRoot, KEY_FILE), 'utf8')).trim();
if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) {
  throw new Error('The IndexNow key does not match the protocol format.');
}

const keyUrl = SITE + '/' + KEY_FILE;
const keyResponse = await fetch(keyUrl, { signal: AbortSignal.timeout(15000) });
if (!keyResponse.ok) {
  throw new Error('The published IndexNow key file returned HTTP ' + keyResponse.status + ': ' + keyUrl);
}
const publishedKey = (await keyResponse.text()).trim();
if (publishedKey !== key) {
  throw new Error('The published IndexNow key file does not match the repository key.');
}

const batch = JSON.parse(await readFile(path.resolve(batchFile), 'utf8'));
const urls = [...new Set(batch.urlList || [])];
if (!urls.length) {
  console.log('No indexable page URLs changed; IndexNow submission skipped.');
  process.exit(0);
}
if (urls.length > 10000) {
  throw new Error('IndexNow batch exceeds the 10,000 URL protocol limit.');
}
for (const value of urls) {
  const url = new URL(value);
  if (url.origin !== SITE || url.protocol !== 'https:' || url.search || url.hash) {
    throw new Error('Refusing to submit an invalid or off-site URL: ' + value);
  }
}

const response = await fetch(API, {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: 'licat.xyz',
    key,
    urlList: urls,
  }),
  signal: AbortSignal.timeout(30000),
});
const responseBody = await response.text();

if (response.status !== 200 && response.status !== 202) {
  throw new Error('IndexNow returned HTTP ' + response.status + ': ' + responseBody);
}

console.log('IndexNow accepted ' + urls.length + ' URL(s).');
console.log('HTTP status: ' + response.status);
console.log(response.status === 202
  ? 'The submission is accepted and the key verification is pending.'
  : 'The submission was successfully received.');
console.log('Batch mode: ' + batch.mode);
console.log('Changed files: ' + (batch.changedFiles || []).length);
