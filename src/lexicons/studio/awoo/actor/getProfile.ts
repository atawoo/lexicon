import { document, object, params, query, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.actor.getProfile',
	defs: {
		main: query({
			parameters: params({
				properties: {
					actor: required(string({ format: 'at-identifier' })),
				},
			}),
			output: {
				encoding: 'application/json',
				schema: object({
					properties: {
						profile: required(ref({ ref: 'studio.awoo.actor.defs#profileView' })),
					},
				}),
			},
			// no awoo profile, inactive or unknown: indistinguishable on purpose
			errors: [{ name: 'ProfileNotFound' }],
		}),
	},
});
