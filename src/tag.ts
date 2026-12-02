export const MAX_TAG_GRAPHEMES = 64;

const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

// letters, combining marks, digits, `_`, `(`, `)`, and `-` / `'` (positions checked separately)
const ALLOWED = /^[\p{L}\p{M}\p{N}_()\-']+$/u;

const countGraphemes = (value: string): number => {
	let count = 0;
	for (const _ of segmenter.segment(value)) {
		count++;
	}
	return count;
};

export const isNormalizedTag = (tag: string): boolean => {
	if (!ALLOWED.test(tag)) {
		return false;
	}
	if (tag !== tag.normalize('NFC') || tag !== tag.toLowerCase()) {
		return false;
	}
	if (tag.startsWith('_') || tag.endsWith('_') || tag.includes('__')) {
		return false;
	}
	// `-` and `'` only inside a word: never first or last
	if (/^[-']|[-']$/.test(tag)) {
		return false;
	}
	const graphemes = countGraphemes(tag);
	return graphemes >= 1 && graphemes <= MAX_TAG_GRAPHEMES;
};

export const normalizeTag = (input: string): string | null => {
	const tag = input
		.normalize('NFC')
		.toLowerCase()
		.replace(/[‘’ʼ]/g, "'")
		.replace(/[\s_]+/gu, '_')
		.replace(/^_+|_+$/g, '');

	return isNormalizedTag(tag) ? tag : null;
};
