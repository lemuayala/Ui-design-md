#!/usr/bin/env node
/**
 * Prints the CHANGELOG.md section for a version (used by CI & GitHub Releases).
 *
 *   node scripts/changelog-section.mjs [version]
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const version = process.argv[2] ?? pkg.version
const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8').replace(/\r\n/g, '\n')

const escaped = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const match = changelog.match(
  new RegExp(`^## \\[${escaped}\\][^\\n]*\\n([\\s\\S]*?)(?=^## \\[|$(?![\\s\\S]))`, 'm'),
)
const body = match?.[1]?.trim()

if (!body) {
  console.error(`CHANGELOG.md has no entry for ${version}. Add a "## [${version}] - YYYY-MM-DD" section.`)
  process.exit(1)
}
process.stdout.write(`${body}\n`)
