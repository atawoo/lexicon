import { document, object, params, query, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'ink.awoo.getPublication',
	defs: {
		main: query({
			description: 'get a publication by name',
			parameters: params({
				properties: {
					// its awoo.ink name, as in <name>.awoo.ink
					blog: required(string({ maxLength: 32 })),
				},
			}),
			output: {
				encoding: 'application/json',
				schema: object({
					properties: {
						publication: required(ref({ ref: 'ink.awoo.defs#publicationView' })),
					},
				}),
			},
			errors: [{ name: 'PublicationNotFound' }],
		}),
	},
});
