const browserGlobals = [
  'AbortSignal',
  'Element',
  'FormData',
  'HTMLElement',
  'IntersectionObserver',
  'KeyboardEvent',
  'MouseEvent',
  'Node',
  'URL',
  'URLSearchParams',
  'cancelAnimationFrame',
  'clearTimeout',
  'console',
  'document',
  'fetch',
  'localStorage',
  'matchMedia',
  'navigator',
  'performance',
  'requestAnimationFrame',
  'scrollTo',
  'window',
];

export default [
  {
    ignores: ['dist/**', 'node_modules/**'],
  },
  {
    files: ['**/*.js', '**/*.jsx', '**/*.mjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: Object.fromEntries(
        [...browserGlobals, 'process'].map((name) => [name, 'readonly'])
      ),
    },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
    },
  },
];
