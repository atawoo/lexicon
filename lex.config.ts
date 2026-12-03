import { defineLexiconConfig } from '@atcute/lex-cli';

export default defineLexiconConfig({
	generate: {
		files: ['src/lexicons/**/*.ts'],
		outdir: 'generated/',
		imports: ['@atcute/atproto', '@atcute/bluesky'],
	},
	export: {
		outdir: 'generated/json/',
		clean: true,
	},
});
