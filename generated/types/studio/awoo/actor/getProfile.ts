import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';
import * as StudioAwooActorDefs from "./defs.js";

const _mainSchema = /*#__PURE__*/ v.query(
	"studio.awoo.actor.getProfile",
	{
		"params": /*#__PURE__*/ v.object({
			"actor": /*#__PURE__*/ v.actorIdentifierString(),
		}),
		"output": {
			"type": "lex",
			"schema": /*#__PURE__*/ v.object(
				{
					get "profile"() {
						return StudioAwooActorDefs.profileViewSchema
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
		"studio.awoo.actor.getProfile": mainSchema;
	}
}
