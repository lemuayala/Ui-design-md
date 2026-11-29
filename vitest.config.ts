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
        'packages/core/src/**/*.ts',
        'packages/mcp/src/**/*.ts',
        'lib/marked-words.ts',
        'lib/scroll-progress.ts',
        'lib/config.ts',
        'lib/seo.ts',
        'lib/i18n/dictionaries.ts',
      ],
      exclude: [
        '**/*.test.ts',
        'packages/core/src/index.ts',
        'packages/core/src/cli.ts',
        'packages/mcp/src/index.ts',
        'packages/mcp/src/cli.ts',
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
      '@lemuayala/ui-forge-core': path.resolve(__dirname, 'packages/core/src/index.ts'),
      '@': path.resolve(__dirname, '.'),
    },
  },
})
