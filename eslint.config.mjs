import withNuxt from './.nuxt/eslint.config.mjs'
import prettier from 'eslint-config-prettier'

export default withNuxt(
  {
    ignores: ['.nuxt/**', '.output/**', 'dist/**', 'coverage/**'],
  },
  {
    files: ['app/**/*.{ts,vue}'],
    rules: { '@typescript-eslint/no-explicit-any': 'error' },
  },
  prettier,
)
