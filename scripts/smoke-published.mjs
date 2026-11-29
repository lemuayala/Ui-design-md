#!/usr/bin/env node
/**
 * Post-publish smoke test: exercises @lemuayala/ui-forge-core and @lemuayala/ui-forge-mcp
 * directly from the public npm registry.
 */
import { execFile } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)
const isWindows = process.platform === 'win32'
const run = (cmd, args, opts = {}) =>
  isWindows
    ? execFileAsync([cmd, ...args].join(' '), { ...opts, shell: true })
    : execFileAsync(cmd, args, opts)

const mcpPkgJsonUrl = new URL('../packages/mcp/package.json', import.meta.url)
const mcpPkg = JSON.parse(await readFile(mcpPkgJsonUrl, 'utf8'))
const corePkg = JSON.parse(
  await readFile(new URL('../packages/core/package.json', import.meta.url), 'utf8'),
)

const version = process.argv[2] ?? mcpPkg.version
const VISIBILITY_TIMEOUT_MS = Number(process.env.SMOKE_NPM_WAIT_MS ?? 180_000)

const requireFromMcp = createRequire(mcpPkgJsonUrl)
const sdkImport = (p) => import(pathToFileURL(requireFromMcp.resolve(p)).href)
const { Client } = await sdkImport('@modelcontextprotocol/sdk/client/index.js')
const { StdioClientTransport } = await sdkImport('@modelcontextprotocol/sdk/client/stdio.js')

const failures = []
const check = (ok, label) => {
  console.log(`${ok ? '  ✓' : '  ✗'} ${label}`)
  if (!ok) failures.push(label)
}

async function isPublic(name) {
  try {
    const { stdout } = await run('npm', ['view', `${name}@${version}`, 'version'])
    return stdout.trim() === version
  } catch {
    return false
  }
}

async function waitForNpm(names) {
  const deadline = Date.now() + VISIBILITY_TIMEOUT_MS
  const pending = new Set(names)
  while (pending.size && Date.now() < deadline) {
    for (const name of [...pending]) if (await isPublic(name)) pending.delete(name)
    if (pending.size) await new Promise((r) => setTimeout(r, 10_000))
  }
  return [...pending]
}

async function smokeMcp() {
  console.log(`\nMCP · npx -y ${mcpPkg.name}@${version}`)
  const transport = new StdioClientTransport({
    command: 'npx',
    args: ['-y', `${mcpPkg.name}@${version}`],
    stderr: 'ignore',
    ...(isWindows ? { shell: true } : {}),
  })
  const client = new Client({ name: 'ui-forge-smoke', version: '1.0.0' })
  await client.connect(transport)
  try {
    check(client.getServerVersion()?.version === version, `server reports version ${version}`)
    const tools = (await client.listTools()).tools.map((t) => t.name)
    for (const tool of [
      'list_design_systems',
      'compile_design_md',
      'export_design_tokens',
      'audit_and_fix_contrast',
    ]) {
      check(tools.includes(tool), `exposes tool ${tool}`)
    }
    const res = await client.callTool({
      name: 'compile_design_md',
      arguments: { brand: 'linear', ui: 'dashboard', autoFixContrast: true },
    })
    const payload = JSON.parse(res.content?.[0]?.text ?? 'null')
    check(!res.isError && !!payload?.designMd, 'compile_design_md succeeds')
  } finally {
    await client.close()
  }
}

async function smokeCli() {
  console.log(`\nCLI · npx -y ${corePkg.name}@${version} init --brand linear`)
  const dir = await mkdtemp(join(tmpdir(), 'uiforge-smoke-'))
  try {
    await writeFile(join(dir, 'package.json'), JSON.stringify({ name: 'smoke-app', private: true }))
    await run('npx', ['-y', `${corePkg.name}@${version}`, 'init', '--brand', 'linear'], { cwd: dir })
    const file = await readFile(join(dir, 'DESIGN.md'), 'utf8').catch(() => '')
    check(file.includes('## 1.'), 'writes 9-section DESIGN.md')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

console.log(`UIForge post-publish smoke test · v${version}`)
const missing = await waitForNpm([corePkg.name, mcpPkg.name])
if (missing.length) {
  const list = missing.map((n) => `${n}@${version}`).join(', ')
  const msg =
    `${list} is not publicly installable after ${VISIBILITY_TIMEOUT_MS / 1000}s. ` +
    'Approve staged packages in npmjs.com or verify Trusted Publisher settings, then re-run.'
  console.error(process.env.GITHUB_ACTIONS ? `::error title=npm version not public::${msg}` : msg)
  process.exit(2)
}

await smokeMcp()
await smokeCli()

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed.`)
  process.exit(1)
}
console.log('\nAll smoke checks passed.')
