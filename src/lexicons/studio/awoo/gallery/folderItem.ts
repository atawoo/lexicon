import { document, object, record, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.gallery.folderItem',
	defs: {
		// one submission in one folder.
		// duplicates of the same submission in the same folder count once; the most recent one's sortKey wins.
		main: record({
			key: 'tid',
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
