import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import * as ComAtprotoLabelDefs from "@atcute/atproto/types/label/defs";
import * as StudioAwooActorDefs from "../actor/defs.js";
import * as StudioAwooDefs from "../defs.js";

const _imageViewSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.gallery.defs#imageView")),
		"alt": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string()),
		get "aspectRatio"() {
			return /*#__PURE__*/ v.optional(StudioAwooDefs.aspectRatioSchema)
		},
		"blurhash": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string()),
		"fullsize": /*#__PURE__*/ v.genericUriString(),
		"original": /*#__PURE__*/ v.genericUriString(),
		"thumb": /*#__PURE__*/ v.genericUriString(),
	}
);
const _submissionViewSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.gallery.defs#submissionView")),
		get "aspectRatio"() {
			return /*#__PURE__*/ v.optional(StudioAwooDefs.aspectRatioSchema)
		},
		get "author"() {
			return StudioAwooActorDefs.profileViewBasicSchema
		},
		"blurhash": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string()),
		"blurred": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.genericUriString()),
		"cid": /*#__PURE__*/ v.cidString(),
		"createdAt": /*#__PURE__*/ v.datetimeString(),
		"description": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string()),
		"indexedAt": /*#__PURE__*/ v.datetimeString(),
		get "labels"() {
			return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.array(ComAtprotoLabelDefs.labelSchema))
		},
		get "media"() {
			return /*#__PURE__*/ v.array(/*#__PURE__*/ v.variant([imageViewSchema]))
		},
		"mediaType": /*#__PURE__*/ v.string(),
		"thumb": /*#__PURE__*/ v.genericUriString(),
		"title": /*#__PURE__*/ v.string(),
		"uri": /*#__PURE__*/ v.resourceUriString(),
	}
);
const _submissionViewBasicSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.gallery.defs#submissionViewBasic")),
		get "aspectRatio"() {
			return /*#__PURE__*/ v.optional(StudioAwooDefs.aspectRatioSchema)
		},
		get "author"() {
			return StudioAwooActorDefs.profileViewBasicSchema
		},
		"blurhash": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string()),
		"createdAt": /*#__PURE__*/ v.datetimeString(),
		"indexedAt": /*#__PURE__*/ v.datetimeString(),
		get "labels"() {
			return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.array(ComAtprotoLabelDefs.labelSchema))
		},
		"mediaType": /*#__PURE__*/ v.string(),
		"thumb": /*#__PURE__*/ v.genericUriString(),
		"title": /*#__PURE__*/ v.string(),
		"uri": /*#__PURE__*/ v.resourceUriString(),
	}
);
type imageView$schematype = typeof _imageViewSchema;
type submissionView$schematype = typeof _submissionViewSchema;
type submissionViewBasic$schematype = typeof _submissionViewBasicSchema;

export interface imageViewSchema extends imageView$schematype {}

export interface submissionViewSchema extends submissionView$schematype {}

export interface submissionViewBasicSchema extends submissionViewBasic$schematype {}
export const imageViewSchema = _imageViewSchema as imageViewSchema;
export const submissionViewSchema = _submissionViewSchema as submissionViewSchema;
export const submissionViewBasicSchema = _submissionViewBasicSchema as submissionViewBasicSchema;

export interface ImageView extends v.InferInput<typeof imageViewSchema> {}

export interface SubmissionView extends v.InferInput<typeof submissionViewSchema> {}

export interface SubmissionViewBasic extends v.InferInput<typeof submissionViewBasicSchema> {}
