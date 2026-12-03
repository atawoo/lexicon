import { document, object, record, ref, required, string, union } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.block',
	defs: {
		main: record({
			key: 'any',
			record: object({
				properties: {
					subject: required(union({ refs: [ref({ ref: '#account' })] })),
					createdAt: required(string({ format: 'datetime' })),
				},
			}),
		}),
		account: object({
			properties: {
				did: required(string({ format: 'did' })),
			},
		}),
	},
});
