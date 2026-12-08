import { document, object, params, query, ref, required, string, unknown } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'ink.awoo.getPost',
	defs: {
		main: query({
			description: 'get a specific post',
			parameters: params({
				properties: {
					// its awoo.ink name, as in <name>.awoo.ink
					blog: required(string({ maxLength: 32 })),
					// the post's path, like /my-post
					path: required(string()),
				},
			}),
			output: {
				encoding: 'application/json',
				schema: object({
					properties: {
						post: required(ref({ ref: 'ink.awoo.defs#postView' })),
						// the site.standard.document record itself, with its content
						record: required(unknown()),
					},
				}),
			},
			errors: [{ name: 'PublicationNotFound' }, { name: 'PostNotFound' }],
		}),
	},
});
