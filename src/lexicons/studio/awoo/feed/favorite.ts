import { document, object, record, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.feed.favorite',
	defs: {
		// a public bookmark, not a like.
		// duplicates of the same subject count once; unfavoriting deletes every copy.
		main: record({
			key: 'tid',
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
