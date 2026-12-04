import { blob, document, object, record, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'download.awoo.file',
	defs: {
		main: record({
			key: 'tid',
			record: object({
				properties: {
					file: required(blob({ accept: ['*/*'] })),
					name: required(
						string({
							description:
								'Display name of the file, like "holiday-2026.jpg". If no name is provided by the user, the original filename should be used.',
							minGraphemes: 1,
							maxGraphemes: 256,
							maxLength: 2560,
						}),
					),
					alt: string({ maxGraphemes: 2000, maxLength: 20000 }),
					createdAt: required(string({ format: 'datetime' })),
				},
			}),
		}),
	},
});
