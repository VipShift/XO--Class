import js from '@eslint/js';
import pluginReact from 'eslint-plugin-react';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: { js, react: pluginReact },
    extends: ['eslint:recommended', 'plugin:react/recommended'],
    rules: {
      // Отключаем требование импортировать React для JSX
      'react/react-in-jsx-scope': 'off',
      // Исправляем ошибку target=_blank без rel
      'react/jsx-no-target-blank': ['error', { allowReferrer: true }],
      // Можно добавить свои правила
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
]);
