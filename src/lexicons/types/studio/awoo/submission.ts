import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';
import * as ComAtprotoLabelDefs from "@atcute/atproto/types/label/defs";

const _imageSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.submission#image")),
		/**
		 * @maxLength 10000
		 * @maxGraphemes 2000
		 */
		"alt": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[
				/*#__PURE__*/ v.stringLength(0, 10000),
				/*#__PURE__*/ v.stringGraphemes(0, 2000)
			]
		)),
		/**
		 * @minimum 1
		 */
		"height": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.integer(),
			[/*#__PURE__*/ v.integerRange(1)]
		)),
		/**
		 * @accept image/*
		 * @maxSize 50000000
		 */
		"image": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.blob(),
			[
				/*#__PURE__*/ v.blobSize(50000000),
				/*#__PURE__*/ v.blobAccept(["image/*"])
			]
		),
		/**
		 * @minimum 1
		 */
		"width": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.integer(),
			[/*#__PURE__*/ v.integerRange(1)]
		)),
	}
);
const _mainSchema = /*#__PURE__*/ v.record(
	/*#__PURE__*/ v.tidString(),
	/*#__PURE__*/ v.object(
		{
			"$type": /*#__PURE__*/ v.literal("studio.awoo.submission"),
			"createdAt": /*#__PURE__*/ v.datetimeString(),
			/**
			 * @maxLength 100000
			 * @maxGraphemes 10000
			 */
			"description": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string(),
				[
					/*#__PURE__*/ v.stringLength(0, 100000),
					/*#__PURE__*/ v.stringGraphemes(0, 10000)
				]
			)),
			/**
			 * Self-labels mirroring rating, for apps that do not know this lexicon.
			 */
			get "labels"() {
				return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.variant([ComAtprotoLabelDefs.selfLabelsSchema]))
			},
			/**
			 * @minLength 1
			 * @maxLength 100
			 */
			get "media"() {
				return /*#__PURE__*/ v.constrain(
					/*#__PURE__*/ v.array(/*#__PURE__*/ v.variant([imageSchema])),
					[/*#__PURE__*/ v.arrayLength(1, 100)]
				)
			},
			/**
			 * Treat unknown values as the strictest rating.
			 */
			"rating": /*#__PURE__*/ v.string<"adult" | "general" | "mature" | (string & {})>(),
			/**
			 * @maxLength 3000
			 * @maxGraphemes 300
			 */
			"title": /*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string(),
				[
					/*#__PURE__*/ v.stringLength(0, 3000),
					/*#__PURE__*/ v.stringGraphemes(0, 300)
				]
			),
		}
	)
);
type image$schematype = typeof _imageSchema;
type main$schematype = typeof _mainSchema;

export interface imageSchema extends image$schematype {}

export interface mainSchema extends main$schematype {}
export const imageSchema = _imageSchema as imageSchema;
export const mainSchema = _mainSchema as mainSchema;

export interface Image extends v.InferInput<typeof imageSchema> {}

export interface Main extends v.InferInput<typeof mainSchema> {}
declare module '@atcute/lexicons/ambient' {
	interface Records {
		"studio.awoo.submission": mainSchema;
	}
}
