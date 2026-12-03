import { blob, document, object, record, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.gallery.folder',
	defs: {
		// a folder in the author's gallery; membership lives in studio.awoo.gallery.folderItem records
		main: record({
			key: 'tid',
			record: object({
				properties: {
					name: required(string({ minGraphemes: 1, maxGraphemes: 64, maxLength: 640 })),
					description: string({ maxGraphemes: 2000, maxLength: 20000 }),
					cover: blob({ accept: ['image/*'] }),
					// missing means "newest"; unknown values fall back to "newest"
					sortMode: string({ knownValues: ['manual', 'newest'], maxLength: 64 }),
					createdAt: required(string({ format: 'datetime' })),
				},
			}),
		}),
	},
});
