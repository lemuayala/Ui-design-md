import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { detectProjectContext, isSafeRelativeDir, runUiForgeCli } from '../cli-runner'

describe('@lemuayala/ui-forge-core CLI (runUiForgeCli)', () => {
  it('prints help, lists systems, and validates relative directories', () => {
    const out: string[] = []
    const err: string[] = []
    const io = {
      cwd: process.cwd(),
      stdout: (m: string) => out.push(m),
      stderr: (m: string) => err.push(m),
    }

    expect(runUiForgeCli(['--help'], io)).toBe(0)
    expect(out.join('\n')).toContain('UIForge CLI')

    out.length = 0
    expect(runUiForgeCli(['list'], io)).toBe(0)
    expect(out.join('\n')).toContain('Brand Design Systems (24)')

    expect(isSafeRelativeDir('.')).toBe(true)
    expect(isSafeRelativeDir('styles/tokens')).toBe(true)
    expect(isSafeRelativeDir('../escape')).toBe(false)
    expect(isSafeRelativeDir('/etc/passwd')).toBe(false)
  })

  it('runs WCAG contrast audits via CLI', () => {
    const out: string[] = []
    const err: string[] = []
    const io = {
      cwd: process.cwd(),
      stdout: (m: string) => out.push(m),
      stderr: (m: string) => err.push(m),
    }

    expect(runUiForgeCli(['audit', '#93c5fd', '#ffffff'], io)).toBe(1)
    const parsed = JSON.parse(out[0])
    expect(parsed.passesAA).toBe(false)
    expect(parsed.suggestedRatio).toBeGreaterThanOrEqual(4.5)

    out.length = 0
    expect(runUiForgeCli(['audit', '#93c5fd', '#ffffff', '--fix'], io)).toBe(0)
    expect(runUiForgeCli(['audit', 'not-hex', '#ffffff'], io)).toBe(1)
    expect(err.length).toBeGreaterThan(0)
  })

  it('auto-detects project stack and compiles DESIGN.md + tokens + Cursor rules', () => {
    const dir = mkdtempSync(join(tmpdir(), 'uiforge-cli-'))
    try {
      writeFileSync(
        join(dir, 'package.json'),
        JSON.stringify({
          name: '@acme/cloud-console',
          dependencies: { next: '16.4.6', react: '19.0.0' },
        }),
        'utf8',
      )

      const detected = detectProjectContext(dir)
      expect(detected).toEqual({ stack: 'next', name: 'Cloud Console' })

      const out: string[] = []
      const err: string[] = []
      const io = {
        cwd: dir,
        stdout: (m: string) => out.push(m),
        stderr: (m: string) => err.push(m),
      }

      const code = runUiForgeCli(
        [
          'init',
          '--brand',
          'linear',
          '--ui',
          'dashboard',
          '--tokens',
          'tailwind-v4',
          '--auto-fix-aa',
          '--agent-rules',
        ],
        io,
      )
      expect(code).toBe(0)
      expect(existsSync(join(dir, 'DESIGN.md'))).toBe(true)
      expect(existsSync(join(dir, 'tokens.css'))).toBe(true)
      expect(existsSync(join(dir, '.cursor/rules/design-system.mdc'))).toBe(true)

      const tokensCss = readFileSync(join(dir, 'tokens.css'), 'utf8')
      expect(tokensCss).toContain('@theme inline')

      err.length = 0
      expect(runUiForgeCli(['init', '--preset', 'minimalist'], io)).toBe(0)
      expect(err.join('\n')).toContain('Skipped DESIGN.md')

      expect(
        runUiForgeCli(['init', '--brand', 'stripe', '--tokens', 'w3c-json', '--force'], io),
      ).toBe(0)
      expect(existsSync(join(dir, 'tokens.json'))).toBe(true)

      expect(runUiForgeCli(['init', '--brand', 'unknown-brand'], io)).toBe(1)
      expect(runUiForgeCli(['init', '--dir', '../bad'], io)).toBe(1)
      expect(runUiForgeCli(['unknown-cmd'], io)).toBe(1)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })
})
