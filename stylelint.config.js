/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    // BEM: bloque__elemento--modificador
    'selector-class-pattern': [
      '^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$',
      { message: 'Usa BEM: bloque__elemento--modificador' },
    ],
    'selector-max-id': 0,
    'max-nesting-depth': 3,
    'declaration-no-important': true,
    'color-named': 'never',
  },
  overrides: [
    {
      files: ['src/styles/{components,layout,pages}/**/*.scss'],
      rules: {
        // Los colores se definen una sola vez, en abstracts/_tokens.scss
        'color-no-hex': true,
        'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla'],
      },
    },
    {
      // Única excepción: anular animaciones para quien pide menos movimiento
      files: ['src/styles/base/_motion.scss'],
      rules: { 'declaration-no-important': null },
    },
  ],
};
