import { array, blob, boolean, document, integer, object, ref, required, string, union } from '@atcute/lexicon-doc/builder';

const BLOCKS = ['#text', '#heading', '#list', '#image', '#code', '#diagram', '#quote', '#divider'];

const blocks = (maxLength: number, except?: string) =>
	array({
		maxLength,
		items: union({ refs: BLOCKS.filter((b) => b !== except).map((b) => ref({ ref: b })) }),
	});

// columns only sit at the top level of a post, never inside anything
const topLevelBlocks = (maxLength: number) =>
	array({
		maxLength,
		items: union({ refs: [...BLOCKS, '#columns'].map((b) => ref({ ref: b })) }),
	});

const facets = () => array({ maxLength: 1000, items: ref({ ref: '#facet' }) });

export default document({
	id: 'ink.awoo.content',
	defs: {
		main: object({
			properties: {
				blocks: required(topLevelBlocks(1000)),
			},
		}),

		text: object({
			properties: {
				text: required(string({ maxLength: 100000, maxGraphemes: 10000 })),
				facets: facets(),
			},
		}),
		heading: object({
			properties: {
				text: required(string({ maxLength: 3000, maxGraphemes: 300 })),
				facets: facets(),
				level: required(integer({ minimum: 1, maximum: 3 })),
			},
		}),
		list: object({
			properties: {
				ordered: boolean(),
				items: required(array({ minLength: 1, maxLength: 1000, items: ref({ ref: '#listItem' }) })),
			},
		}),
		listItem: object({
			properties: {
				blocks: required(blocks(100)),
			},
		}),
		image: object({
			properties: {
				image: required(blob({ accept: ['image/*'] })),
				alt: string({ maxLength: 20000, maxGraphemes: 2000 }),
				aspectRatio: ref({ ref: '#aspectRatio' }),
			},
		}),
		code: object({
			properties: {
				code: required(string({ maxLength: 100000 })),
				language: string({ maxLength: 64 }),
			},
		}),
		// only the source is stored, readers draw it
		diagram: object({
			properties: {
				source: required(string({ maxLength: 20000 })),
				syntax: required(string({ maxLength: 64, knownValues: ['mermaid'] })),
			},
		}),
		// no quotes directly inside quotes
		quote: object({
			properties: {
				blocks: required(blocks(100, '#quote')),
			},
		}),
		divider: object({
			properties: {},
		}),
		// side by side, stacked on narrow screens; equal widths unless one grows
		columns: object({
			properties: {
				columns: required(array({ minLength: 2, maxLength: 3, items: ref({ ref: '#column' }) })),
			},
		}),
		column: object({
			properties: {
				blocks: required(blocks(100)),
				// takes twice the room of the others; readers use the first one marked
				grow: boolean(),
			},
		}),

		aspectRatio: object({
			properties: {
				width: required(integer({ minimum: 1 })),
				height: required(integer({ minimum: 1 })),
			},
		}),

		// same shape as bluesky's richtext facets: utf-8 byte offsets, may overlap
		facet: object({
			properties: {
				index: required(ref({ ref: '#byteSlice' })),
				features: required(
					array({
						items: union({
							refs: [
								ref({ ref: '#bold' }),
								ref({ ref: '#italic' }),
								ref({ ref: '#underline' }),
								ref({ ref: '#strike' }),
								ref({ ref: '#codeSpan' }),
								ref({ ref: '#link' }),
								ref({ ref: '#size' }),
							],
						}),
					}),
				),
			},
		}),
		byteSlice: object({
			properties: {
				byteStart: required(integer({ minimum: 0 })),
				byteEnd: required(integer({ minimum: 0 })),
			},
		}),
		bold: object({ properties: {} }),
		italic: object({ properties: {} }),
		underline: object({ properties: {} }),
		strike: object({ properties: {} }),
		codeSpan: object({ properties: {} }),
		link: object({
			properties: {
				uri: required(string({ format: 'uri' })),
			},
		}),
		// readers decide what each size looks like, unknown sizes render as normal text
		size: object({
			properties: {
				value: required(string({ maxLength: 64, knownValues: ['tiny', 'whisper', 'yell', 'scream'] })),
			},
		}),
	},
});
