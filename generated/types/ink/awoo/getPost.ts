import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';
import * as InkAwooDefs from "./defs.js";

const _mainSchema = /*#__PURE__*/ v.query(
	"ink.awoo.getPost",
	{
		"params": /*#__PURE__*/ v.object(
			{
				/**
				 * @maxLength 32
				 */
				"blog": /*#__PURE__*/ v.constrain(
					/*#__PURE__*/ v.string(),
					[/*#__PURE__*/ v.stringLength(0, 32)]
				),
				"path": /*#__PURE__*/ v.string(),
			}
		),
		"output": {
			"type": "lex",
			"schema": /*#__PURE__*/ v.object(
				{
					get "post"() {
						return InkAwooDefs.postViewSchema
					},
					"record": /*#__PURE__*/ v.unknown(),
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
		"ink.awoo.getPost": mainSchema;
	}
}
