import { document, object, record, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.favorite',
	defs: {
		// a public bookmark, not a like.
		// key is derived from the subject URI, so there is one favorite per subject.
		main: record({
			key: 'any',
			record: object({
				properties: {
					// submission or app.bsky.feed.post; unversioned, survives edits
					subject: required(string({ format: 'at-uri' })),
					createdAt: required(string({ format: 'datetime' })),
				},
			}),
		}),
	},
});
