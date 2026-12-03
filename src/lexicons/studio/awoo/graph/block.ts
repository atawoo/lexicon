import { document, object, record, ref, required, string, union } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.graph.block',
	defs: {
		// duplicates of the same subject count once; unblocking deletes every copy.
		main: record({
			key: 'tid',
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
