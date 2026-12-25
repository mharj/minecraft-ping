import {defineConfig} from 'oxfmt';

export default defineConfig({
	ignorePatterns: ['package.json', 'pnpm-lock.yaml'],
	bracketSpacing: false,
	printWidth: 160,
	singleQuote: true,
	sortImports: {
		groups: [
			['value-builtin', 'type-builtin'],
			['value-external', 'type-external'],
			['type-internal', 'value-internal'],
			['type-parent', 'type-sibling', 'type-index', 'value-parent', 'value-sibling', 'value-index'],
			['side_effect', 'side_effect_style', 'style'],
			'unknown',
		],
		newlinesBetween: false,
	},
	tabWidth: 2,
	useTabs: true,
	overrides: [
		{
			files: ['**/*.json'],
			options: {
				useTabs: false,
				tabWidth: 2,
			},
		},
	],
});
