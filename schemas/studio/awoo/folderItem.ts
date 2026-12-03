import { document, object, record, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.folderItem',
	defs: {
		// one submission in one folder.
		// key is derived from the folder URI + subject URI, so a submission is in a folder at most once.
		main: record({
			key: 'any',
			record: object({
				properties: {
					folder: required(string({ format: 'at-uri' })),
					// a submission in the same repo; enforced at ingest
					subject: required(string({ format: 'at-uri' })),
					// fractional index, only used when the folder's sortMode is "manual"
					sortKey: string({ maxLength: 64 }),
					createdAt: required(string({ format: 'datetime' })),
				},
			}),
		}),
	},
});
