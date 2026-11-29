#!/usr/bin/env node
/**
 * Synchronizes version across the entire UIForge monorepo and CHANGELOG.md:
 *   - package.json
 *   - packages/core/package.json
 *   - packages/mcp/package.json
 *   - packages/mcp/server.json
 *   - lib/config.ts
 *   - components/landing/LandingPage.tsx
 *   - CHANGELOG.md (inserts a generated section from git log if missing)
 *
 * Usage:
 *   node scripts/bump-version.mjs <patch|minor|major|X.Y.Z>
 */
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')

const arg = process.argv[2] ?? 'patch'
const rootPkgPath = path.join(root, 'package.json')
const rootPkg = JSON.parse(fs.readFileSync(rootPkgPath, 'utf8'))
const current = rootPkg.version

function computeNextVersion(ver, bump) {
  if (/^\d+\.\d+\.\d+$/.test(bump)) return bump
  const [maj, min, pat] = ver.split('.').map(Number)
  if (bump === 'major') return `${maj + 1}.0.0`
  if (bump === 'minor') return `${maj}.${min + 1}.0`
  if (bump === 'patch') return `${maj}.${min}.${pat + 1}`
  throw new Error(`Invalid version argument "${bump}". Expected patch | minor | major | X.Y.Z`)
}

const nextVersion = computeNextVersion(current, arg)

function updateJson(relPath, mutator) {
  const full = path.join(root, relPath)
  const data = JSON.parse(fs.readFileSync(full, 'utf8'))
  mutator(data)
  fs.writeFileSync(full, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
}

updateJson('package.json', (d) => {
  d.version = nextVersion
})
updateJson('packages/core/package.json', (d) => {
  d.version = nextVersion
})
updateJson('packages/mcp/package.json', (d) => {
  d.version = nextVersion
})
updateJson('packages/mcp/server.json', (d) => {
  d.version = nextVersion
  if (Array.isArray(d.packages)) {
    for (const p of d.packages) p.version = nextVersion
  }
})

// Update lib/config.ts
const configPath = path.join(root, 'lib/config.ts')
if (fs.existsSync(configPath)) {
  const src = fs.readFileSync(configPath, 'utf8')
  fs.writeFileSync(
    configPath,
    src.replace(/version:\s*'[^']+'/, `version: '${nextVersion}'`),
    'utf8',
  )
}

// Update LandingPage.tsx footer badge
const landingPath = path.join(root, 'components/landing/LandingPage.tsx')
if (fs.existsSync(landingPath)) {
  const src = fs.readFileSync(landingPath, 'utf8')
  fs.writeFileSync(landingPath, src.replace(/>v\d+\.\d+\.\d+</, `>v${nextVersion}<`), 'utf8')
}

// Update packages/mcp/src/server.ts McpServer version
const mcpServerPath = path.join(root, 'packages/mcp/src/server.ts')
if (fs.existsSync(mcpServerPath)) {
  const src = fs.readFileSync(mcpServerPath, 'utf8')
  fs.writeFileSync(
    mcpServerPath,
    src.replace(/version:\s*'[^']+'/, `version: '${nextVersion}'`),
    'utf8',
  )
}

// Ensure CHANGELOG.md has a section for nextVersion
const changelogPath = path.join(root, 'CHANGELOG.md')
const changelog = fs.readFileSync(changelogPath, 'utf8')
if (!changelog.includes(`## [${nextVersion}]`)) {
  let bullets = '- Maintenance & package updates.'
  try {
    const lastTag = execSync('git describe --tags --abbrev=0', {
      cwd: root,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim()
    const log = execSync(`git log ${lastTag}..HEAD --no-merges --pretty=format:"- %s"`, {
      cwd: root,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim()
    if (log) bullets = log
  } catch {
    try {
      const log = execSync('git log -n 8 --no-merges --pretty=format:"- %s"', {
        cwd: root,
        stdio: ['ignore', 'pipe', 'ignore'],
      })
        .toString()
        .trim()
      if (log) bullets = log
    } catch {
      /* ignore */
    }
  }

  const today = new Date().toISOString().slice(0, 10)
  const entry = `## [${nextVersion}] - ${today}\n\n### Changed\n\n${bullets}\n\n`
  const updated = changelog.replace(/(^## \[)/m, `${entry}$1`)
  fs.writeFileSync(changelogPath, updated, 'utf8')
}

console.log(nextVersion)
