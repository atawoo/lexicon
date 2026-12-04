import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';

const _mainSchema = /*#__PURE__*/ v.record(
	/*#__PURE__*/ v.tidString(),
	/*#__PURE__*/ v.object(
		{
			"$type": /*#__PURE__*/ v.literal("download.awoo.file"),
			/**
			 * @maxLength 20000
			 * @maxGraphemes 2000
			 */
			"alt": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string(),
				[
					/*#__PURE__*/ v.stringLength(0, 20000),
					/*#__PURE__*/ v.stringGraphemes(0, 2000)
				]
			)),
			"createdAt": /*#__PURE__*/ v.datetimeString(),
			"file": /*#__PURE__*/ v.blob(),
			/**
			 * Display name of the file, like "holiday-2026.jpg". If no name is provided by the user, the original filename should be used.
			 * @maxLength 2560
			 * @minGraphemes 1
			 * @maxGraphemes 256
			 */
			"name": /*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string(),
				[
					/*#__PURE__*/ v.stringLength(0, 2560),
					/*#__PURE__*/ v.stringGraphemes(1, 256)
				]
			),
		}
	)
);
type main$schematype = typeof _mainSchema;

export interface mainSchema extends main$schematype {}
export const mainSchema = _mainSchema as mainSchema;

export interface Main extends v.InferInput<typeof mainSchema> {}
declare module '@atcute/lexicons/ambient' {
	interface Records {
		"download.awoo.file": mainSchema;
	}
}
