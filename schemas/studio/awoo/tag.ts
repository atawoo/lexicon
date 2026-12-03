import { array, document, object, record, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.tag',
	defs: {
		// one tagger's opinions on one subject, never a copy of the current tag set.
		// key is derived from the subject URI, so there is one record per tagger per subject.
		main: record({
			key: 'any',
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
				// raw tag as written by the tagger; normalization (see src/tag.ts) is enforced at ingest, not here
				tag: required(string({ minGraphemes: 1, maxGraphemes: 64, maxLength: 640 })),
			},
		}),
	},
});
