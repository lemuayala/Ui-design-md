import path from 'path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    exclude: [
      '**/node_modules/**',
      '**/.next/**',
      '**/dist/**',
      'graphify-out/**',
      '.agents/**',
    ],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      include: [
        'lib/color.ts',
        'lib/presets.ts',
        'lib/brand-systems.ts',
        'lib/ui-types.ts',
        'lib/parameters.ts',
        'lib/prompt-generator.ts',
        'lib/token-exports.ts',
        'lib/preview-html.ts',
        'lib/marked-words.ts',
        'lib/scroll-progress.ts',
        'lib/config.ts',
        'lib/seo.ts',
        'lib/i18n/dictionaries.ts',
      ],
      thresholds: {
        statements: 85,
        branches: 75,
        functions: 85,
        lines: 85,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
})
