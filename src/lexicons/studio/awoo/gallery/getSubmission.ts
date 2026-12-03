import { document, object, params, query, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.gallery.getSubmission',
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
						submission: required(ref({ ref: 'studio.awoo.gallery.defs#submissionView' })),
					},
				}),
			},
			errors: [{ name: 'SubmissionNotFound' }],
		}),
	},
});
