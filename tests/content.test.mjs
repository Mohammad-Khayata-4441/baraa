import assert from 'node:assert/strict';
import fs from 'node:fs';
const ar = JSON.parse(fs.readFileSync('content/ar.json', 'utf8'));
const en = JSON.parse(fs.readFileSync('content/en.json', 'utf8'));
assert.deepEqual(Object.keys(ar), Object.keys(en));
assert.equal(ar.works.length, en.works.length);
assert.ok(ar.works.length >= 6);
assert.ok(ar.regional.title && en.regional.title);
console.log('Bilingual content structure is complete');
