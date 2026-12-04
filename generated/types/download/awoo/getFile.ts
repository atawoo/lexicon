import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';
import * as DownloadAwooDefs from "./defs.js";

const _mainSchema = /*#__PURE__*/ v.query(
	"download.awoo.getFile",
	{
		"params": /*#__PURE__*/ v.object({
			"uri": /*#__PURE__*/ v.resourceUriString(),
		}),
		"output": {
			"type": "lex",
			"schema": /*#__PURE__*/ v.object(
				{
					get "file"() {
						return DownloadAwooDefs.fileViewSchema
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
		"download.awoo.getFile": mainSchema;
	}
}
