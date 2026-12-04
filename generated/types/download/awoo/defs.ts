import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';

const _authorViewSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("download.awoo.defs#authorView")),
	"avatar": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.genericUriString()),
	"did": /*#__PURE__*/ v.didString(),
	"displayName": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string()),
	"handle": /*#__PURE__*/ v.handleString(),
});
const _fileViewSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("download.awoo.defs#fileView")),
		"alt": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string()),
		get "author"() {
			return authorViewSchema
		},
		"cid": /*#__PURE__*/ v.cidString(),
		"createdAt": /*#__PURE__*/ v.datetimeString(),
		"indexedAt": /*#__PURE__*/ v.datetimeString(),
		"mimeType": /*#__PURE__*/ v.string(),
		"name": /*#__PURE__*/ v.string(),
		"raw": /*#__PURE__*/ v.genericUriString(),
		/**
		 * @minimum 0
		 */
		"size": /*#__PURE__*/ v.integer(),
		"uri": /*#__PURE__*/ v.resourceUriString(),
		"url": /*#__PURE__*/ v.genericUriString(),
	}
);
type authorView$schematype = typeof _authorViewSchema;
type fileView$schematype = typeof _fileViewSchema;

export interface authorViewSchema extends authorView$schematype {}

export interface fileViewSchema extends fileView$schematype {}
export const authorViewSchema = _authorViewSchema as authorViewSchema;
export const fileViewSchema = _fileViewSchema as fileViewSchema;

export interface AuthorView extends v.InferInput<typeof authorViewSchema> {}

export interface FileView extends v.InferInput<typeof fileViewSchema> {}
