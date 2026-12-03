import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import * as StudioAwooActorProfile from "./profile.js";
import * as StudioAwooGalleryDefs from "../gallery/defs.js";

const _profileViewSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.actor.defs#profileView")),
		"avatar": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.genericUriString()),
		"banner": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.genericUriString()),
		"commissionStatus": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string<"closed" | "open" | "waitlist" | (string & {})>()),
		"description": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string()),
		"did": /*#__PURE__*/ v.didString(),
		"displayName": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string()),
		get "featured"() {
			return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.array(StudioAwooGalleryDefs.submissionViewBasicSchema))
		},
		"handle": /*#__PURE__*/ v.handleString(),
		"indexedAt": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.datetimeString()),
		get "links"() {
			return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.array(StudioAwooActorProfile.linkSchema))
		},
	}
);
const _profileViewBasicSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.actor.defs#profileViewBasic")),
	"avatar": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.genericUriString()),
	"did": /*#__PURE__*/ v.didString(),
	"displayName": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.string()),
	"handle": /*#__PURE__*/ v.handleString(),
});
type profileView$schematype = typeof _profileViewSchema;
type profileViewBasic$schematype = typeof _profileViewBasicSchema;

export interface profileViewSchema extends profileView$schematype {}

export interface profileViewBasicSchema extends profileViewBasic$schematype {}
export const profileViewSchema = _profileViewSchema as profileViewSchema;
export const profileViewBasicSchema = _profileViewBasicSchema as profileViewBasicSchema;

export interface ProfileView extends v.InferInput<typeof profileViewSchema> {}

export interface ProfileViewBasic extends v.InferInput<typeof profileViewBasicSchema> {}
