import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';

const _mainSchema = /*#__PURE__*/ v.record(
	/*#__PURE__*/ v.tidString(),
	/*#__PURE__*/ v.object(
		{
			"$type": /*#__PURE__*/ v.literal("studio.awoo.gallery.folderItem"),
			"createdAt": /*#__PURE__*/ v.datetimeString(),
			"folder": /*#__PURE__*/ v.resourceUriString(),
			/**
			 * @maxLength 64
			 */
			"sortKey": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string(),
				[/*#__PURE__*/ v.stringLength(0, 64)]
			)),
			"subject": /*#__PURE__*/ v.resourceUriString(),
		}
	)
);
type main$schematype = typeof _mainSchema;

export interface mainSchema extends main$schematype {}
export const mainSchema = _mainSchema as mainSchema;

export interface Main extends v.InferInput<typeof mainSchema> {}
declare module '@atcute/lexicons/ambient' {
	interface Records {
		"studio.awoo.gallery.folderItem": mainSchema;
	}
}
