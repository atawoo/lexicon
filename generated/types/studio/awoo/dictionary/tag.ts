import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';

const _mainSchema = /*#__PURE__*/ v.record(
	/*#__PURE__*/ v.tidString(),
	/*#__PURE__*/ v.object(
		{
			"$type": /*#__PURE__*/ v.literal("studio.awoo.dictionary.tag"),
			/**
			 * @maxLength 256
			 */
			get "absent"() {
				return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
					/*#__PURE__*/ v.array(tagSchema),
					[/*#__PURE__*/ v.arrayLength(0, 256)]
				))
			},
			"createdAt": /*#__PURE__*/ v.datetimeString(),
			/**
			 * @maxLength 256
			 */
			get "present"() {
				return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
					/*#__PURE__*/ v.array(tagSchema),
					[/*#__PURE__*/ v.arrayLength(0, 256)]
				))
			},
			"subject": /*#__PURE__*/ v.resourceUriString(),
		}
	)
);
const _tagSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.dictionary.tag#tag")),
		/**
		 * @maxLength 640
		 * @minGraphemes 1
		 * @maxGraphemes 64
		 */
		"tag": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[
				/*#__PURE__*/ v.stringLength(0, 640),
				/*#__PURE__*/ v.stringGraphemes(1, 64)
			]
		),
	}
);
type main$schematype = typeof _mainSchema;
type tag$schematype = typeof _tagSchema;

export interface mainSchema extends main$schematype {}

export interface tagSchema extends tag$schematype {}
export const mainSchema = _mainSchema as mainSchema;
export const tagSchema = _tagSchema as tagSchema;

export interface Main extends v.InferInput<typeof mainSchema> {}

export interface Tag extends v.InferInput<typeof tagSchema> {}
declare module '@atcute/lexicons/ambient' {
	interface Records {
		"studio.awoo.dictionary.tag": mainSchema;
	}
}
