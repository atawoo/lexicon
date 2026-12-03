import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';
import type {} from '@atcute/lexicons/ambient';

const _accountSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("studio.awoo.graph.block#account")),
	"did": /*#__PURE__*/ v.didString(),
});
const _mainSchema = /*#__PURE__*/ v.record(
	/*#__PURE__*/ v.tidString(),
	/*#__PURE__*/ v.object(
		{
			"$type": /*#__PURE__*/ v.literal("studio.awoo.graph.block"),
			"createdAt": /*#__PURE__*/ v.datetimeString(),
			get "subject"() {
				return /*#__PURE__*/ v.variant([accountSchema])
			},
		}
	)
);
type account$schematype = typeof _accountSchema;
type main$schematype = typeof _mainSchema;

export interface accountSchema extends account$schematype {}

export interface mainSchema extends main$schematype {}
export const accountSchema = _accountSchema as accountSchema;
export const mainSchema = _mainSchema as mainSchema;

export interface Account extends v.InferInput<typeof accountSchema> {}

export interface Main extends v.InferInput<typeof mainSchema> {}
declare module '@atcute/lexicons/ambient' {
	interface Records {
		"studio.awoo.graph.block": mainSchema;
	}
}
