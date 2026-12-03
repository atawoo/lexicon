import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';
import * as ComAtprotoLabelDefs from "@atcute/atproto/types/label/defs";
import * as StudioAwooDefs from "../defs.js";

const _mainSchema = /*#__PURE__*/ v.record(
	/*#__PURE__*/ v.tidString(),
	/*#__PURE__*/ v.object(
		{
			"$type": /*#__PURE__*/ v.literal("studio.awoo.gallery.submission"),
			/**
			 * @accept image/*
			 */
			"cover": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.blob(),
				[/*#__PURE__*/ v.blobAccept(["image/*"])]
			)),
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
			get "labels"() {
				return /*#__PURE__*/ v.variant([ComAtprotoLabelDefs.selfLabelsSchema])
			},
			/**
			 * @minLength 1
			 * @maxLength 1
			 */
			get "media"() {
				return /*#__PURE__*/ v.constrain(
					/*#__PURE__*/ v.array(/*#__PURE__*/ v.variant([StudioAwooDefs.imageSchema])),
					[/*#__PURE__*/ v.arrayLength(1, 1)]
				)
			},
			/**
			 * @maxLength 640
			 * @minGraphemes 1
			 * @maxGraphemes 64
			 */
			"title": /*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.string(),
				[
					/*#__PURE__*/ v.stringLength(0, 640),
					/*#__PURE__*/ v.stringGraphemes(1, 64)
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
		"studio.awoo.gallery.submission": mainSchema;
	}
}
