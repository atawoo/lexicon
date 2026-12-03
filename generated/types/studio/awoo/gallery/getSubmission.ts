import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';
import * as StudioAwooGalleryDefs from "./defs.js";

const _mainSchema = /*#__PURE__*/ v.query(
	"studio.awoo.gallery.getSubmission",
	{
		"params": /*#__PURE__*/ v.object({
			"uri": /*#__PURE__*/ v.resourceUriString(),
		}),
		"output": {
			"type": "lex",
			"schema": /*#__PURE__*/ v.object(
				{
					get "submission"() {
						return StudioAwooGalleryDefs.submissionViewSchema
					},
				}
			),
		}
	}
);
type main$schematype = typeof _mainSchema;

export interface mainSchema extends main$schematype {}
export const mainSchema = _mainSchema as mainSchema;

export interface $params extends v.InferInput<mainSchema['params']> {}

export interface $output extends v.InferXRPCBodyInput<mainSchema['output']> {}
declare module '@atcute/lexicons/ambient' {
	interface XRPCQueries {
		"studio.awoo.gallery.getSubmission": mainSchema;
	}
}
