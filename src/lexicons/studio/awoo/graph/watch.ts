import { document, object, record, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.graph.watch',
	defs: {
		// duplicates of the same subject count once; unwatching deletes every copy.
		main: record({
			key: 'tid',
			record: object({
				properties: {
					subject: required(string({ format: 'did' })),
					createdAt: required(string({ format: 'datetime' })),
				},
			}),
		}),
	},
});
