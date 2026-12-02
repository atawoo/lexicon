import { array, blob, document, integer, object, record, ref, required, string, union } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.submission',
	defs: {
		main: record({
			key: 'tid',
			description: 'A piece of work in an artist\'s gallery.',
			record: object({
				properties: {
					title: required(string({ maxLength: 3000, maxGraphemes: 300 })),
					description: string({ maxLength: 100000, maxGraphemes: 10000 }),
					media: required(
						array({
							minLength: 1,
							maxLength: 100,
							items: union({ refs: [ref({ ref: '#image' })] }),
						}),
					),
					rating: required(
						string({
							description: 'Treat unknown values as the strictest rating.',
							knownValues: ['general', 'mature', 'adult'],
						}),
					),
					labels: union({
						description: 'Self-labels mirroring rating, for apps that do not know this lexicon.',
						refs: [ref({ ref: 'com.atproto.label.defs#selfLabels' })],
					}),
					createdAt: required(string({ format: 'datetime' })),
				},
			}),
		}),
		image: object({
			properties: {
				image: required(blob({ accept: ['image/*'], maxSize: 50_000_000 })),
				alt: string({ maxLength: 10000, maxGraphemes: 2000 }),
				width: integer({ minimum: 1 }),
				height: integer({ minimum: 1 }),
			},
		}),
	},
});
