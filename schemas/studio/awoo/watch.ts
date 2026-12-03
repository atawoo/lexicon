import { document, object, record, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.watch',
	defs: {
		main: record({
			key: 'any',
			record: object({
				properties: {
					subject: required(string({ format: 'did' })),
					createdAt: required(string({ format: 'datetime' })),
				},
			}),
		}),
	},
});
