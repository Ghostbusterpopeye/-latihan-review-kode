const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      camelcase: 'error',
      'no-console': 'warn',
      'max-lines-per-function': ['warn', 50],
      'no-unused-vars': 'error',
    },
  },
];