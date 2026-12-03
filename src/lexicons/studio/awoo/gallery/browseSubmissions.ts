import { array, document, integer, object, params, query, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.gallery.browseSubmissions',
	defs: {
		// everyone's most recent submissions
		main: query({
			parameters: params({
				properties: {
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
		}),
	},
});
