import { array, document, integer, object, params, query, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.gallery.getGallery',
	defs: {
		// one artist's submissions, newest first
		main: query({
			parameters: params({
				properties: {
					actor: required(string({ format: 'at-identifier' })),
					limit: integer({ minimum: 1, maximum: 100, default: 50 }),
					cursor: string(),
				},
			}),
			output: {
				encoding: 'application/json',
				schema: object({
					properties: {
						submissions: required(array({ items: ref({ ref: 'studio.awoo.gallery.defs#submissionViewBasic' }) })),
						// missing means no more pages
						cursor: string(),
					},
				}),
			},
			errors: [{ name: 'ProfileNotFound' }],
		}),
	},
});
