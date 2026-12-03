import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';

const _aspectRatioSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.defs#aspectRatio")),
		/**
		 * @minimum 1
		 */
		"height": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.integer(),
			[/*#__PURE__*/ v.integerRange(1)]
		),
		/**
		 * @minimum 1
		 */
		"width": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.integer(),
			[/*#__PURE__*/ v.integerRange(1)]
		),
	}
);
const _imageSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.defs#image")),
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
		get "aspectRatio"() {
			return /*#__PURE__*/ v.optional(aspectRatioSchema)
		},
		/**
		 * @accept image/*
		 */
		"image": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.blob(),
			[/*#__PURE__*/ v.blobAccept(["image/*"])]
		),
	}
);
type aspectRatio$schematype = typeof _aspectRatioSchema;
type image$schematype = typeof _imageSchema;

export interface aspectRatioSchema extends aspectRatio$schematype {}

export interface imageSchema extends image$schematype {}
export const aspectRatioSchema = _aspectRatioSchema as aspectRatioSchema;
export const imageSchema = _imageSchema as imageSchema;

export interface AspectRatio extends v.InferInput<typeof aspectRatioSchema> {}

export interface Image extends v.InferInput<typeof imageSchema> {}
