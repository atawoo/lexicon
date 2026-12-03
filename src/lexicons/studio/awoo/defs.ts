import { blob, document, integer, object, ref, required, string } from '@atcute/lexicon-doc/builder';

export default document({
	id: 'studio.awoo.defs',
	defs: {
		image: object({
			properties: {
				image: required(blob({ accept: ['image/*'] })),
				alt: string({ maxLength: 20000, maxGraphemes: 2000 }),
				aspectRatio: ref({ ref: '#aspectRatio' }),
			},
		}),
		aspectRatio: object({
			properties: {
				width: required(integer({ minimum: 1 })),
				height: required(integer({ minimum: 1 })),
			},
		}),
	},
});
