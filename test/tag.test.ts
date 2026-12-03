import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isNormalizedTag, normalizeTag } from '../src/lib/tag.ts';

test('normalizes case, whitespace and underscores', () => {
	assert.equal(normalizeTag('Red Fox'), 'red_fox');
	assert.equal(normalizeTag('  red   fox  '), 'red_fox');
	assert.equal(normalizeTag('red__fox'), 'red_fox');
	assert.equal(normalizeTag('_red_fox_'), 'red_fox');
});

test('keeps disambiguation and in-word punctuation', () => {
	assert.equal(normalizeTag('Jack (Beastars)'), 'jack_(beastars)');
	assert.equal(normalizeTag('half-elf'), 'half-elf');
	assert.equal(normalizeTag('Jack-o’-lantern'), "jack-o'-lantern");
});

test('allows any script and normalizes to NFC', () => {
	assert.equal(normalizeTag('犬'), '犬');
	assert.equal(normalizeTag('Волк'), 'волк');
	assert.equal(normalizeTag('café'), 'café');
});

test('rejects search syntax and disallowed characters', () => {
	assert.equal(normalizeTag('-dog'), null);
	assert.equal(normalizeTag('~dog'), null);
	assert.equal(normalizeTag('dog-'), null);
	assert.equal(normalizeTag('do*g'), null);
	assert.equal(normalizeTag('dog,cat'), null);
	assert.equal(normalizeTag('artist:someone'), null);
	assert.equal(normalizeTag('c++'), null);
	assert.equal(normalizeTag('   '), null);
});

test('limits length in graphemes, not code units', () => {
	assert.equal(normalizeTag('a'.repeat(64)), 'a'.repeat(64));
	assert.equal(normalizeTag('a'.repeat(65)), null);
	assert.equal(normalizeTag('犬'.repeat(64)), '犬'.repeat(64));
});

test('isNormalizedTag rejects unnormalized input', () => {
	assert.equal(isNormalizedTag('red_fox'), true);
	assert.equal(isNormalizedTag('Red_Fox'), false);
	assert.equal(isNormalizedTag('red fox'), false);
	assert.equal(isNormalizedTag('café'), false);
});
