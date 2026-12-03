import { array, blob, document, object, record, ref, required, string, union } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.gallery.submission',
	defs: {
		main: record({
			key: 'tid',
			record: object({
				properties: {
					title: required(string({ minGraphemes: 1, maxGraphemes: 64, maxLength: 640 })),
					description: string({ maxGraphemes: 10000, maxLength: 100000 }),
					media: required(
						array({
							minLength: 1,
							maxLength: 1,
							items: union({ refs: [ref({ ref: 'studio.awoo.defs#image' })] }),
						}),
					),
					cover: blob({ accept: ['image/*'] }),
					labels: required(union({ refs: [ref({ ref: 'com.atproto.label.defs#selfLabels' })] })),
					createdAt: required(string({ format: 'datetime' })),
				},
			}),
		}),
	},
});
