import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';

const _authorViewSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.defs#authorView")),
	"did": /*#__PURE__*/ v.didString(),
	"handle": /*#__PURE__*/ v.handleString(),
});
const _postViewSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.defs#postView")),
		"cid": /*#__PURE__*/ v.cidString(),
		"coverImage": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.genericUriString()),
		/**
		 * @maxLength 30000
		 * @maxGraphemes 3000
		 */
		"description": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[
				/*#__PURE__*/ v.stringLength(0, 30000),
				/*#__PURE__*/ v.stringGraphemes(0, 3000)
			]
		)),
		"path": /*#__PURE__*/ v.string(),
		"publishedAt": /*#__PURE__*/ v.datetimeString(),
		"tags": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.array(/*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[
				/*#__PURE__*/ v.stringLength(0, 1280),
				/*#__PURE__*/ v.stringGraphemes(0, 128)
			]
		))),
		/**
		 * @maxLength 5000
		 * @maxGraphemes 500
		 */
		"title": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[
				/*#__PURE__*/ v.stringLength(0, 5000),
				/*#__PURE__*/ v.stringGraphemes(0, 500)
			]
		),
		"updatedAt": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.datetimeString()),
		"uri": /*#__PURE__*/ v.resourceUriString(),
		"url": /*#__PURE__*/ v.genericUriString(),
	}
);
const _publicationViewSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.defs#publicationView")),
		get "author"() {
			return authorViewSchema
		},
		/**
		 * @maxLength 30000
		 * @maxGraphemes 3000
		 */
		"description": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[
				/*#__PURE__*/ v.stringLength(0, 30000),
				/*#__PURE__*/ v.stringGraphemes(0, 3000)
			]
		)),
		/**
		 * @maxLength 32
		 */
		"name": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[/*#__PURE__*/ v.stringLength(0, 32)]
		),
		get "theme"() {
			return /*#__PURE__*/ v.optional(themeViewSchema)
		},
		/**
		 * @maxLength 5000
		 * @maxGraphemes 500
		 */
		"title": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[
				/*#__PURE__*/ v.stringLength(0, 5000),
				/*#__PURE__*/ v.stringGraphemes(0, 500)
			]
		),
		"uri": /*#__PURE__*/ v.resourceUriString(),
		"url": /*#__PURE__*/ v.genericUriString(),
	}
);
const _themeViewSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.defs#themeView")),
		/**
		 * @maxLength 7
		 */
		"accent": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[/*#__PURE__*/ v.stringLength(0, 7)]
		),
		/**
		 * @maxLength 7
		 */
		"accentForeground": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[/*#__PURE__*/ v.stringLength(0, 7)]
		),
		/**
		 * @maxLength 7
		 */
		"background": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[/*#__PURE__*/ v.stringLength(0, 7)]
		),
		/**
		 * @maxLength 7
		 */
		"foreground": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[/*#__PURE__*/ v.stringLength(0, 7)]
		),
	}
);
type authorView$schematype = typeof _authorViewSchema;
type postView$schematype = typeof _postViewSchema;
type publicationView$schematype = typeof _publicationViewSchema;
type themeView$schematype = typeof _themeViewSchema;

export interface authorViewSchema extends authorView$schematype {}

export interface postViewSchema extends postView$schematype {}

export interface publicationViewSchema extends publicationView$schematype {}

export interface themeViewSchema extends themeView$schematype {}
export const authorViewSchema = _authorViewSchema as authorViewSchema;
export const postViewSchema = _postViewSchema as postViewSchema;
export const publicationViewSchema = _publicationViewSchema as publicationViewSchema;
export const themeViewSchema = _themeViewSchema as themeViewSchema;

export interface AuthorView extends v.InferInput<typeof authorViewSchema> {}

export interface PostView extends v.InferInput<typeof postViewSchema> {}

export interface PublicationView extends v.InferInput<typeof publicationViewSchema> {}

export interface ThemeView extends v.InferInput<typeof themeViewSchema> {}
