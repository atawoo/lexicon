import { document, integer, object, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'download.awoo.defs',
	defs: {
		fileView: object({
			properties: {
				uri: required(string({ format: 'at-uri' })),
				cid: required(string({ format: 'cid' })),
				author: required(ref({ ref: '#authorView' })),
				name: required(string()),
				alt: string(),
				mimeType: required(string()),
				size: required(integer({ minimum: 0 })),
				// the share page: the short link if this record holds it, otherwise /<did>/<rkey>
				url: required(string({ format: 'uri' })),
				// the file itself, served through awoo.download
				raw: required(string({ format: 'uri' })),
				createdAt: required(string({ format: 'datetime' })),
				// when awoo.download first found the record
				indexedAt: required(string({ format: 'datetime' })),
			},
		}),
		authorView: object({
			properties: {
				did: required(string({ format: 'did' })),
				// "handle.invalid" when the handle doesn't verify
				handle: required(string({ format: 'handle' })),
				displayName: string(),
				avatar: string({ format: 'uri' }),
			},
		}),
	},
});
