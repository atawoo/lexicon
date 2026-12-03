import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';

const _mainSchema = /*#__PURE__*/ v.record(
	/*#__PURE__*/ v.tidString(),
	/*#__PURE__*/ v.object(
		{
			"$type": /*#__PURE__*/ v.literal("studio.awoo.gallery.folder"),
			/**
			 * @accept image/*
			 */
			"cover": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.blob(),
				[/*#__PURE__*/ v.blobAccept(["image/*"])]
			)),
			"createdAt": /*#__PURE__*/ v.datetimeString(),
			/**
			 * @maxLength 20000
			 * @maxGraphemes 2000
			 */
			"description": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string(),
				[
					/*#__PURE__*/ v.stringLength(0, 20000),
					/*#__PURE__*/ v.stringGraphemes(0, 2000)
				]
			)),
			/**
			 * @maxLength 640
			 * @minGraphemes 1
			 * @maxGraphemes 64
			 */
			"name": /*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string(),
				[
					/*#__PURE__*/ v.stringLength(0, 640),
					/*#__PURE__*/ v.stringGraphemes(1, 64)
				]
			),
			/**
			 * @maxLength 64
			 */
			"sortMode": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string<"manual" | "newest" | (string & {})>(),
				[/*#__PURE__*/ v.stringLength(0, 64)]
			)),
		}
	)
);
type main$schematype = typeof _mainSchema;

export interface mainSchema extends main$schematype {}
export const mainSchema = _mainSchema as mainSchema;

export interface Main extends v.InferInput<typeof mainSchema> {}
declare module '@atcute/lexicons/ambient' {
	interface Records {
		"studio.awoo.gallery.folder": mainSchema;
	}
}
