// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
  // Design-system rules from CLAUDE.md, enforced instead of restated.
  // Matches any string or template literal, which is where class names live.
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': ['error', ...tokenRules()],
    },
  },
  // shadcn primitives in ui/ still carry two raw gray-* classes (grid-pattern,
  // slider). They keep every other token rule; the palette rule waits on a
  // token choice for those two.
  {
    files: ['src/components/ui/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': ['error', ...tokenRules({ palette: false })],
    },
  },
])

function tokenRules({ palette = true } = {}) {
  const both = (re, message) => [
    { selector: `Literal[value=${re}]`, message },
    { selector: `TemplateElement[value.raw=${re}]`, message },
  ]
  return [
    ...(palette
      ? both(
          '/(^|[\\s:])(?:[a-z]+-)+(gray|cyan)-\\d/',
          'No raw gray-*/cyan-* classes: use lab tokens, e.g. text-(--lab-text-muted). See CLAUDE.md > Design System.',
        )
      : []),
    ...both(
      '/-\\[var\\(--/',
      'Tailwind 4 syntax: write bg-(--lab-bg), not bg-[var(--lab-bg)].',
    ),
    ...both(
      '/font-\\[family-name:/',
      'Use lab-display-font or lab-data-font, not font-[family-name:...].',
    ),
  ]
}
