import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';

const _featuredSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.actor.profile#featured")),
	"subject": /*#__PURE__*/ v.resourceUriString(),
});
const _linkSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.actor.profile#link")),
		/**
		 * @maxLength 640
		 * @maxGraphemes 64
		 */
		"label": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[
				/*#__PURE__*/ v.stringLength(0, 640),
				/*#__PURE__*/ v.stringGraphemes(0, 64)
			]
		)),
		"uri": /*#__PURE__*/ v.genericUriString(),
	}
);
const _mainSchema = /*#__PURE__*/ v.record(
	/*#__PURE__*/ v.literal("self"),
	/*#__PURE__*/ v.object(
		{
			"$type": /*#__PURE__*/ v.literal("studio.awoo.actor.profile"),
			/**
			 * @accept image/png, image/jpeg, image/webp
			 * @maxSize 1000000
			 */
			"avatar": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.blob(),
				[
					/*#__PURE__*/ v.blobSize(1000000),
					/*#__PURE__*/ v.blobAccept(["image/png", "image/jpeg", "image/webp"])
				]
			)),
			/**
			 * @accept image/png, image/jpeg, image/webp
			 * @maxSize 2000000
			 */
			"banner": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.blob(),
				[
					/*#__PURE__*/ v.blobSize(2000000),
					/*#__PURE__*/ v.blobAccept(["image/png", "image/jpeg", "image/webp"])
				]
			)),
			/**
			 * @maxLength 64
			 */
			"commissionStatus": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string<"closed" | "open" | "waitlist" | (string & {})>(),
				[/*#__PURE__*/ v.stringLength(0, 64)]
			)),
			"createdAt": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.datetimeString()),
			/**
			 * @maxLength 25600
			 * @maxGraphemes 2560
			 */
			"description": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string(),
				[
					/*#__PURE__*/ v.stringLength(0, 25600),
					/*#__PURE__*/ v.stringGraphemes(0, 2560)
				]
			)),
			/**
			 * @maxLength 640
			 * @maxGraphemes 64
			 */
			"displayName": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string(),
				[
					/*#__PURE__*/ v.stringLength(0, 640),
					/*#__PURE__*/ v.stringGraphemes(0, 64)
				]
			)),
			/**
			 * @maxLength 5
			 */
			get "featured"() {
				return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
					/*#__PURE__*/ v.array(featuredSchema),
					[/*#__PURE__*/ v.arrayLength(0, 5)]
				))
			},
			/**
			 * @maxLength 16
			 */
			get "links"() {
				return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
					/*#__PURE__*/ v.array(linkSchema),
					[/*#__PURE__*/ v.arrayLength(0, 16)]
				))
			},
		}
	)
);
type featured$schematype = typeof _featuredSchema;
type link$schematype = typeof _linkSchema;
type main$schematype = typeof _mainSchema;

export interface featuredSchema extends featured$schematype {}

export interface linkSchema extends link$schematype {}

export interface mainSchema extends main$schematype {}
export const featuredSchema = _featuredSchema as featuredSchema;
export const linkSchema = _linkSchema as linkSchema;
export const mainSchema = _mainSchema as mainSchema;

export interface Featured extends v.InferInput<typeof featuredSchema> {}

export interface Link extends v.InferInput<typeof linkSchema> {}

export interface Main extends v.InferInput<typeof mainSchema> {}
declare module '@atcute/lexicons/ambient' {
	interface Records {
		"studio.awoo.actor.profile": mainSchema;
	}
}
