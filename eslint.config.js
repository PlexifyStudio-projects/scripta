import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import { reactRefresh } from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const noStyles = {
  regex: '\\.(css|scss)$',
  message: 'Los estilos viven en src/styles y solo se importan desde src/main.tsx.',
};
const noParents = {
  regex: '^\\.\\./',
  message: 'Usa el alias @/ en vez de rutas relativas hacia arriba.',
};

/** Impide que una capa importe de las capas que tiene por encima. */
const layer = (files, forbidden) => ({
  files,
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          noStyles,
          noParents,
          {
            regex: `^@/(${forbidden.join('|')})(/|$)`,
            message:
              'Esta capa no puede importar de una superior (docs/ARCHITECTURE.md).',
          },
        ],
      },
    ],
  },
});

export default tseslint.config(
  { ignores: ['dist', 'coverage'] },
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.strictTypeChecked, tseslint.configs.stylisticTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite(),
      jsxA11y.flatConfigs.strict,
    ],
    languageOptions: { globals: globals.browser },
    rules: {
      'no-restricted-imports': ['error', { patterns: [noParents] }],
    },
  },
  layer(['src/app/**/*.{ts,tsx}'], ['main']),
  layer(['src/pages/**/*.{ts,tsx}'], ['app']),
  layer(['src/features/**/*.{ts,tsx}'], ['app', 'pages']),
  layer(['src/components/**/*.{ts,tsx}'], ['app', 'pages', 'features']),
  layer(
    ['src/{hooks,utils,config,types}/**/*.{ts,tsx}'],
    ['app', 'pages', 'features', 'components'],
  ),
  prettier,
);
