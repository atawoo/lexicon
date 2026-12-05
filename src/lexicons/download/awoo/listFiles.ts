import { array, document, integer, object, params, query, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'download.awoo.listFiles',
	defs: {
		main: query({
			parameters: params({
				properties: {
					actor: required(string({ format: 'at-identifier' })),
					limit: integer({ minimum: 1, maximum: 100, default: 50 }),
					cursor: string(),
					// part of the file name, case-insensitive
					q: string({ maxLength: 100 }),
					// an exact type, like image/png, or a whole group, like image/*
					mimeType: string({ maxLength: 100 }),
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
