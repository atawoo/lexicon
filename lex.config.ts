import { defineLexiconConfig } from '@atcute/lex-cli';

export default defineLexiconConfig({
	generate: {
		// lexicons are authored in TypeScript with @atcute/lexicon-doc/builder
		files: ['schemas/**/*.ts'],
		// generated types + runtime validators, do not edit by hand
		outdir: 'src/lexicons/',
		imports: ['@atcute/atproto', '@atcute/bluesky'],
	},
	export: {
		// generated JSON lexicon documents, what gets published to the network
		outdir: 'lexicons/',
		clean: true,
	},
});
