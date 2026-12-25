import {defineConfig} from 'oxlint';

export default defineConfig({
	categories: {
		correctness: 'warn',
	},
	options: {
		typeAware: true,
		typeCheck: true,
	},
	rules: {
		'default-case': 'off',
		'eslint/no-inline-comments': 'off',
		'eslint/one-var': 'off',
		'eslint/sort-imports': 'off', // Disabled because import sorting is handled by oxfmt
		'func-style': 'off',
		'no-magic-numbers': 'off',
		'no-undefined': 'off',
		'prefer-named-capture-group': 'off',
		'sort-keys': 'off',
		'unicorn/filename-case': 'off',
		'unicorn/no-array-reduce': 'off',
		'unicorn/no-array-reverse': 'off',
		'unicorn/no-null': 'off',
		'unicorn/prefer-spread': 'off',
		'unicorn/switch-case-braces': 'off',
		'no-unnecessary-type-parameters': 'off',
	},
	overrides: [
		{
			files: ['**/*.test.ts', '**/*.test-d.ts'],
			rules: {
				'typescript/no-explicit-any': 'off',
				'no-useless-undefined': 'off',
				'no-inferrable-types': 'off',
			},
		},
	],
});
