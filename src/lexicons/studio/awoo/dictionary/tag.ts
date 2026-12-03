import { array, document, object, record, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.dictionary.tag',
	defs: {
		// one tagger's opinions on one subject, never a copy of the current tag set.
		// per tagger and subject, only the most recent record (by repo order, not createdAt) counts.
		// a tag that isn't normalized (see src/tag.ts) is discarded, as is a tag in both present and absent;
		// the rest of the record still counts.
		main: record({
			key: 'tid',
			record: object({
				properties: {
					// submission or app.bsky.feed.post; unversioned, tags survive edits
					subject: required(string({ format: 'at-uri' })),
					// "this tag applies"
					present: array({ maxLength: 256, items: ref({ ref: '#tag' }) }),
					// "this tag does not apply"
					absent: array({ maxLength: 256, items: ref({ ref: '#tag' }) }),
					createdAt: required(string({ format: 'datetime' })),
				},
			}),
		}),
		// object wrapper so per-tag context can be added later without breaking records
		tag: object({
			properties: {
				tag: required(string({ minGraphemes: 1, maxGraphemes: 64, maxLength: 640 })),
			},
		}),
	},
});
