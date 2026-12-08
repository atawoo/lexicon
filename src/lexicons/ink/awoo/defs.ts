import { array, document, object, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'ink.awoo.defs',
	defs: {
		publicationView: object({
			properties: {
				// the site.standard.publication record
				uri: required(string({ format: 'at-uri' })),
				// its awoo.ink name, as in <name>.awoo.ink
				name: required(string({ maxLength: 32 })),
				url: required(string({ format: 'uri' })),
				title: required(string({ maxLength: 5000, maxGraphemes: 500 })),
				description: string({ maxLength: 30000, maxGraphemes: 3000 }),
				// missing means awoo.ink's own colours
				theme: ref({ ref: '#themeView' }),
				author: required(ref({ ref: '#authorView' })),
			},
		}),
		// colours as #rrggbb
		themeView: object({
			properties: {
				background: required(string({ maxLength: 7 })),
				foreground: required(string({ maxLength: 7 })),
				accent: required(string({ maxLength: 7 })),
				accentForeground: required(string({ maxLength: 7 })),
			},
		}),
		authorView: object({
			properties: {
				did: required(string({ format: 'did' })),
				// "handle.invalid" when the handle doesn't verify
				handle: required(string({ format: 'handle' })),
			},
		}),
		postView: object({
			properties: {
				// the site.standard.document record
				uri: required(string({ format: 'at-uri' })),
				cid: required(string({ format: 'cid' })),
				path: required(string()),
				url: required(string({ format: 'uri' })),
				title: required(string({ maxLength: 5000, maxGraphemes: 500 })),
				description: string({ maxLength: 30000, maxGraphemes: 3000 }),
				tags: array({ items: string({ maxLength: 1280, maxGraphemes: 128 }) }),
				// the cover image, served through awoo.ink
				coverImage: string({ format: 'uri' }),
				publishedAt: required(string({ format: 'datetime' })),
				updatedAt: string({ format: 'datetime' }),
			},
		}),
	},
});
