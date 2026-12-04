import { array, document, integer, object, params, query, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'download.awoo.listFiles',
	defs: {
		// one account's files, newest first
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
						files: required(array({ items: ref({ ref: 'download.awoo.defs#fileView' }) })),
						// missing means no more pages
						cursor: string(),
					},
				}),
			},
			errors: [{ name: 'ActorNotFound' }],
		}),
	},
});
