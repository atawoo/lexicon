import type {} from '@atcute/lexicons';
import * as v from '@atcute/lexicons/validations';

const _aspectRatioSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#aspectRatio")),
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
const _boldSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#bold")),
});
const _byteSliceSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#byteSlice")),
		/**
		 * @minimum 0
		 */
		"byteEnd": /*#__PURE__*/ v.integer(),
		/**
		 * @minimum 0
		 */
		"byteStart": /*#__PURE__*/ v.integer(),
	}
);
const _codeSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#code")),
		/**
		 * @maxLength 100000
		 */
		"code": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[/*#__PURE__*/ v.stringLength(0, 100000)]
		),
		/**
		 * @maxLength 64
		 */
		"language": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[/*#__PURE__*/ v.stringLength(0, 64)]
		)),
	}
);
const _codeSpanSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#codeSpan")),
});
const _columnSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#column")),
		/**
		 * @maxLength 100
		 */
		get "blocks"() {
			return /*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.array(/*#__PURE__*/ v.variant([
					codeSchema,
					diagramSchema,
					dividerSchema,
					headingSchema,
					imageSchema,
					listSchema,
					quoteSchema,
					textSchema
				])),
				[/*#__PURE__*/ v.arrayLength(0, 100)]
			)
		},
		"grow": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.boolean()),
	}
);
const _columnsSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#columns")),
		/**
		 * @minLength 2
		 * @maxLength 3
		 */
		get "columns"() {
			return /*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.array(columnSchema),
				[/*#__PURE__*/ v.arrayLength(2, 3)]
			)
		},
	}
);
const _diagramSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#diagram")),
		/**
		 * @maxLength 20000
		 */
		"source": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[/*#__PURE__*/ v.stringLength(0, 20000)]
		),
		/**
		 * @maxLength 64
		 */
		"syntax": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string<"mermaid" | (string & {})>(),
			[/*#__PURE__*/ v.stringLength(0, 64)]
		),
	}
);
const _dividerSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#divider")),
});
const _facetSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#facet")),
		get "features"() {
			return /*#__PURE__*/ v.array(/*#__PURE__*/ v.variant([
				boldSchema,
				codeSpanSchema,
				italicSchema,
				linkSchema,
				sizeSchema,
				strikeSchema,
				underlineSchema
			]))
		},
		get "index"() {
			return byteSliceSchema
		},
	}
);
const _headingSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#heading")),
		/**
		 * @maxLength 1000
		 */
		get "facets"() {
			return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.array(facetSchema),
				[/*#__PURE__*/ v.arrayLength(0, 1000)]
			))
		},
		/**
		 * @minimum 1
		 * @maximum 3
		 */
		"level": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.integer(),
			[/*#__PURE__*/ v.integerRange(1, 3)]
		),
		/**
		 * @maxLength 3000
		 * @maxGraphemes 300
		 */
		"text": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[
				/*#__PURE__*/ v.stringLength(0, 3000),
				/*#__PURE__*/ v.stringGraphemes(0, 300)
			]
		),
	}
);
const _imageSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#image")),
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
const _italicSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#italic")),
});
const _linkSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#link")),
	"uri": /*#__PURE__*/ v.genericUriString(),
});
const _listSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#list")),
		/**
		 * @minLength 1
		 * @maxLength 1000
		 */
		get "items"() {
			return /*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.array(listItemSchema),
				[/*#__PURE__*/ v.arrayLength(1, 1000)]
			)
		},
		"ordered": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.boolean()),
	}
);
const _listItemSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#listItem")),
		/**
		 * @maxLength 100
		 */
		get "blocks"() {
			return /*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.array(/*#__PURE__*/ v.variant([
					codeSchema,
					diagramSchema,
					dividerSchema,
					headingSchema,
					imageSchema,
					listSchema,
					quoteSchema,
					textSchema
				])),
				[/*#__PURE__*/ v.arrayLength(0, 100)]
			)
		},
	}
);
const _mainSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content")),
		/**
		 * @maxLength 1000
		 */
		get "blocks"() {
			return /*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.array(/*#__PURE__*/ v.variant([
					codeSchema,
					columnsSchema,
					diagramSchema,
					dividerSchema,
					headingSchema,
					imageSchema,
					listSchema,
					quoteSchema,
					textSchema
				])),
				[/*#__PURE__*/ v.arrayLength(0, 1000)]
			)
		},
	}
);
const _quoteSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#quote")),
		/**
		 * @maxLength 100
		 */
		get "blocks"() {
			return /*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.array(/*#__PURE__*/ v.variant([
					codeSchema,
					diagramSchema,
					dividerSchema,
					headingSchema,
					imageSchema,
					listSchema,
					textSchema
				])),
				[/*#__PURE__*/ v.arrayLength(0, 100)]
			)
		},
	}
);
const _sizeSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#size")),
		/**
		 * @maxLength 64
		 */
		"value": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string<"scream" | "tiny" | "whisper" | "yell" | (string & {})>(),
			[/*#__PURE__*/ v.stringLength(0, 64)]
		),
	}
);
const _strikeSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#strike")),
});
const _textSchema = /*#__PURE__*/ v.object(
	{
		"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#text")),
		/**
		 * @maxLength 1000
		 */
		get "facets"() {
			return /*#__PURE__*/ v.optional(/*#__PURE__*/ v.constrain(
				/*#__PURE__*/ v.array(facetSchema),
				[/*#__PURE__*/ v.arrayLength(0, 1000)]
			))
		},
		/**
		 * @maxLength 100000
		 * @maxGraphemes 10000
		 */
		"text": /*#__PURE__*/ v.constrain(
			/*#__PURE__*/ v.string(),
			[
				/*#__PURE__*/ v.stringLength(0, 100000),
				/*#__PURE__*/ v.stringGraphemes(0, 10000)
			]
		),
	}
);
const _underlineSchema = /*#__PURE__*/ v.object({
	"$type": /*#__PURE__*/ v.optional(/*#__PURE__*/ v.literal("ink.awoo.content#underline")),
});
type aspectRatio$schematype = typeof _aspectRatioSchema;
type bold$schematype = typeof _boldSchema;
type byteSlice$schematype = typeof _byteSliceSchema;
type code$schematype = typeof _codeSchema;
type codeSpan$schematype = typeof _codeSpanSchema;
type column$schematype = typeof _columnSchema;
type columns$schematype = typeof _columnsSchema;
type diagram$schematype = typeof _diagramSchema;
type divider$schematype = typeof _dividerSchema;
type facet$schematype = typeof _facetSchema;
type heading$schematype = typeof _headingSchema;
type image$schematype = typeof _imageSchema;
type italic$schematype = typeof _italicSchema;
type link$schematype = typeof _linkSchema;
type list$schematype = typeof _listSchema;
type listItem$schematype = typeof _listItemSchema;
type main$schematype = typeof _mainSchema;
type quote$schematype = typeof _quoteSchema;
type size$schematype = typeof _sizeSchema;
type strike$schematype = typeof _strikeSchema;
type text$schematype = typeof _textSchema;
type underline$schematype = typeof _underlineSchema;

export interface aspectRatioSchema extends aspectRatio$schematype {}

export interface boldSchema extends bold$schematype {}

export interface byteSliceSchema extends byteSlice$schematype {}

export interface codeSchema extends code$schematype {}

export interface codeSpanSchema extends codeSpan$schematype {}

export interface columnSchema extends column$schematype {}

export interface columnsSchema extends columns$schematype {}

export interface diagramSchema extends diagram$schematype {}

export interface dividerSchema extends divider$schematype {}

export interface facetSchema extends facet$schematype {}

export interface headingSchema extends heading$schematype {}

export interface imageSchema extends image$schematype {}

export interface italicSchema extends italic$schematype {}

export interface linkSchema extends link$schematype {}

export interface listSchema extends list$schematype {}

export interface listItemSchema extends listItem$schematype {}

export interface mainSchema extends main$schematype {}

export interface quoteSchema extends quote$schematype {}

export interface sizeSchema extends size$schematype {}

export interface strikeSchema extends strike$schematype {}

export interface textSchema extends text$schematype {}

export interface underlineSchema extends underline$schematype {}
export const aspectRatioSchema = _aspectRatioSchema as aspectRatioSchema;
export const boldSchema = _boldSchema as boldSchema;
export const byteSliceSchema = _byteSliceSchema as byteSliceSchema;
export const codeSchema = _codeSchema as codeSchema;
export const codeSpanSchema = _codeSpanSchema as codeSpanSchema;
export const columnSchema = _columnSchema as columnSchema;
export const columnsSchema = _columnsSchema as columnsSchema;
export const diagramSchema = _diagramSchema as diagramSchema;
export const dividerSchema = _dividerSchema as dividerSchema;
export const facetSchema = _facetSchema as facetSchema;
export const headingSchema = _headingSchema as headingSchema;
export const imageSchema = _imageSchema as imageSchema;
export const italicSchema = _italicSchema as italicSchema;
export const linkSchema = _linkSchema as linkSchema;
export const listSchema = _listSchema as listSchema;
export const listItemSchema = _listItemSchema as listItemSchema;
export const mainSchema = _mainSchema as mainSchema;
export const quoteSchema = _quoteSchema as quoteSchema;
export const sizeSchema = _sizeSchema as sizeSchema;
export const strikeSchema = _strikeSchema as strikeSchema;
export const textSchema = _textSchema as textSchema;
export const underlineSchema = _underlineSchema as underlineSchema;

export interface AspectRatio extends v.InferInput<typeof aspectRatioSchema> {}

export interface Bold extends v.InferInput<typeof boldSchema> {}

export interface ByteSlice extends v.InferInput<typeof byteSliceSchema> {}

export interface Code extends v.InferInput<typeof codeSchema> {}

export interface CodeSpan extends v.InferInput<typeof codeSpanSchema> {}

export interface Column extends v.InferInput<typeof columnSchema> {}

export interface Columns extends v.InferInput<typeof columnsSchema> {}

export interface Diagram extends v.InferInput<typeof diagramSchema> {}

export interface Divider extends v.InferInput<typeof dividerSchema> {}

export interface Facet extends v.InferInput<typeof facetSchema> {}

export interface Heading extends v.InferInput<typeof headingSchema> {}

export interface Image extends v.InferInput<typeof imageSchema> {}

export interface Italic extends v.InferInput<typeof italicSchema> {}

export interface Link extends v.InferInput<typeof linkSchema> {}

export interface List extends v.InferInput<typeof listSchema> {}

export interface ListItem extends v.InferInput<typeof listItemSchema> {}

export interface Main extends v.InferInput<typeof mainSchema> {}

export interface Quote extends v.InferInput<typeof quoteSchema> {}

export interface Size extends v.InferInput<typeof sizeSchema> {}

export interface Strike extends v.InferInput<typeof strikeSchema> {}

export interface Text extends v.InferInput<typeof textSchema> {}

export interface Underline extends v.InferInput<typeof underlineSchema> {}
