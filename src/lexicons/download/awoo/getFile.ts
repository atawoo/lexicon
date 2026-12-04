import { document, object, params, query, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'download.awoo.getFile',
	defs: {
		main: query({
			parameters: params({
				properties: {
					uri: required(string({ format: 'at-uri' })),
				},
			}),
			output: {
				encoding: 'application/json',
				schema: object({
					properties: {
						file: required(ref({ ref: 'download.awoo.defs#fileView' })),
					},
				}),
			},
			errors: [{ name: 'FileNotFound' }],
		}),
	},
});
