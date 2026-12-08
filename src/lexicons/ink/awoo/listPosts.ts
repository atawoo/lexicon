import { array, document, integer, object, params, query, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'ink.awoo.listPosts',
	defs: {
		main: query({
			description: 'lists a publications published posts',
			parameters: params({
				properties: {
					// its awoo.ink name, as in <name>.awoo.ink
					blog: required(string({ maxLength: 32 })),
					limit: integer({ minimum: 1, maximum: 100, default: 20 }),
					cursor: string(),
				},
			}),
			output: {
				encoding: 'application/json',
				schema: object({
					properties: {
						// newest first
						posts: required(array({ items: ref({ ref: 'ink.awoo.defs#postView' }) })),
						// missing means no more pages
						cursor: string(),
					},
				}),
			},
			errors: [{ name: 'PublicationNotFound' }],
		}),
	},
});
