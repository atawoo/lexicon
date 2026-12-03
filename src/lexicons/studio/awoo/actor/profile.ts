import { array, blob, document, object, record, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.actor.profile',
	defs: {
		// the account's awoo profile; its existence signals the account uses awoo.
		// missing display fields fall back to app.bsky.actor.profile in the appview.
		main: record({
			key: 'literal:self',
			record: object({
				properties: {
					displayName: string({ maxGraphemes: 64, maxLength: 640 }),
					description: string({ maxGraphemes: 2560, maxLength: 25600 }),
					avatar: blob({ accept: ['image/png', 'image/jpeg', 'image/webp'], maxSize: 1_000_000 }),
					banner: blob({ accept: ['image/png', 'image/jpeg', 'image/webp'], maxSize: 2_000_000 }),
					commissionStatus: string({ knownValues: ['open', 'closed', 'waitlist'], maxLength: 64 }),
					featured: array({ maxLength: 5, items: ref({ ref: '#featured' }) }),
					links: array({ maxLength: 16, items: ref({ ref: '#link' }) }),
					createdAt: string({ format: 'datetime' }),
				},
			}),
		}),
		featured: object({
			properties: {
				// a submission in the same repo; enforced at ingest
				subject: required(string({ format: 'at-uri' })),
			},
		}),
		link: object({
			properties: {
				// only https: links are indexed and rendered
				uri: required(string({ format: 'uri' })),
				label: string({ maxGraphemes: 64, maxLength: 640 }),
			},
		}),
	},
});
