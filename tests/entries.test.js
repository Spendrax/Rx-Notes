// Run with: npm test   (or: node --test)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { visibleEntries, collectOptions, cleanImport, mergeEntries } from '../js/entries.js';
import { seedEntries } from '../js/seed.js';

test('search ignores accents and case', () => {
  const names = visibleEntries(seedEntries, { query: 'HEPARINE' }, 'fr').map(v => v.name);
  assert.deepEqual(names, ['Héparine']);
});

test('category + tag filters combine, results sorted A–Z', () => {
  const names = visibleEntries(seedEntries, { category: 'Anticoagulants', tag: 'monitor labs' }, 'en').map(v => v.name);
  assert.deepEqual(names, ['Heparin', 'Warfarin']);
});

test('filter menus list each category once', () => {
  const categories = collectOptions(seedEntries, 'en', 'category');
  assert.equal(new Set(categories).size, categories.length);
  assert.ok(categories.includes('Cardiovascular'));
});

test('import keeps valid entries and drops junk', () => {
  let n = 0;
  const cleaned = cleanImport([
    { name: 'Test drug', tags: ['a', '', 5], evil: '<script>' },
    { name: '' },
    'not an object',
    { name: { en: 'Both', fr: 'Les deux' }, id: 'x1' },
  ], () => `id${n++}`);
  assert.equal(cleaned.length, 2);
  assert.deepEqual(cleaned[0].tags, ['a']);
  assert.equal(cleaned[0].evil, undefined);
  assert.equal(cleaned[1].id, 'x1');
  assert.throws(() => cleanImport({ not: 'a list' }, () => 'id'));
});

test('merge replaces same id and appends new ones', () => {
  const merged = mergeEntries([{ id: 'a', name: 'old' }, { id: 'b', name: 'B' }], [{ id: 'a', name: 'new' }, { id: 'c', name: 'C' }]);
  assert.deepEqual(merged.map(e => e.name), ['new', 'B', 'C']);
});
