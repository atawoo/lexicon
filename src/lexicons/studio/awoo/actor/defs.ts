import { array, document, object, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.actor.defs',
	defs: {
		profileViewBasic: object({
			properties: {
				did: required(string({ format: 'did' })),
				// "handle.invalid" when the handle doesn't verify
				handle: required(string({ format: 'handle' })),
				displayName: string(),
				avatar: string({ format: 'uri' }),
			},
		}),
		profileView: object({
			properties: {
				did: required(string({ format: 'did' })),
				handle: required(string({ format: 'handle' })),
				displayName: string(),
				avatar: string({ format: 'uri' }),
				description: string(),
				banner: string({ format: 'uri' }),
				commissionStatus: string({ knownValues: ['open', 'closed', 'waitlist'] }),
				links: array({ items: ref({ ref: 'studio.awoo.actor.profile#link' }) }),
				featured: array({ items: ref({ ref: 'studio.awoo.gallery.defs#submissionViewBasic' }) }),
				indexedAt: string({ format: 'datetime' }),
			},
		}),
	},
});
