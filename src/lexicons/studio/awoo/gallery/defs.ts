import { array, document, object, ref, required, string, union } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.gallery.defs',
	defs: {
		// for grids: browse, galleries, featured
		submissionViewBasic: object({
			properties: {
				uri: required(string({ format: 'at-uri' })),
				author: required(ref({ ref: 'studio.awoo.actor.defs#profileViewBasic' })),
				title: required(string()),
				// the cover if there is one, otherwise derived from the media
				thumb: required(string({ format: 'uri' })),
				aspectRatio: ref({ ref: 'studio.awoo.defs#aspectRatio' }),
				// of the thumb; missing until the appview has computed it
				blurhash: string(),
				mediaType: required(string()),
				labels: array({ items: ref({ ref: 'com.atproto.label.defs#label' }) }),
				createdAt: required(string({ format: 'datetime' })),
				indexedAt: required(string({ format: 'datetime' })),
			},
		}),
		submissionView: object({
			properties: {
				uri: required(string({ format: 'at-uri' })),
				cid: required(string({ format: 'cid' })),
				author: required(ref({ ref: 'studio.awoo.actor.defs#profileViewBasic' })),
				title: required(string()),
				description: string(),
				thumb: required(string({ format: 'uri' })),
				// the thumb, blurred beyond recognition: for previews of covered work
				blurred: string({ format: 'uri' }),
				aspectRatio: ref({ ref: 'studio.awoo.defs#aspectRatio' }),
				blurhash: string(),
				mediaType: required(string()),
				media: required(array({ items: union({ refs: [ref({ ref: '#imageView' })] }) })),
				labels: array({ items: ref({ ref: 'com.atproto.label.defs#label' }) }),
				createdAt: required(string({ format: 'datetime' })),
				indexedAt: required(string({ format: 'datetime' })),
			},
		}),
		imageView: object({
			properties: {
				thumb: required(string({ format: 'uri' })),
				fullsize: required(string({ format: 'uri' })),
				// the untouched source file, still served through our pipeline
				original: required(string({ format: 'uri' })),
				alt: string(),
				aspectRatio: ref({ ref: 'studio.awoo.defs#aspectRatio' }),
				blurhash: string(),
			},
		}),
	},
});
