#!/usr/bin/env node
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { createUiForgeMcpServer, printMcpClientConfig } from './server.js'

const args = process.argv.slice(2)

if (args.includes('-h') || args.includes('--help')) {
  process.stdout.write(`UIForge MCP Server (@lemuayala/ui-forge-mcp)

Run over stdio (used by MCP clients):
  npx -y @lemuayala/ui-forge-mcp

Print MCP client JSON config:
  npx -y @lemuayala/ui-forge-mcp --print-config

Add to Claude Code in one command:
  claude mcp add ui-forge -- npx -y @lemuayala/ui-forge-mcp
`)
  process.exit(0)
}

if (args.includes('--print-config') || args[0] === 'config') {
  process.stdout.write(`${printMcpClientConfig()}\n`)
  process.exit(0)
}

async function main() {
  const server = createUiForgeMcpServer()
  const transport = new StdioServerTransport()
  await server.connect(transport)
}

main().catch((err) => {
  process.stderr.write(
    `UIForge MCP fatal error: ${err instanceof Error ? err.message : String(err)}\n`,
  )
  process.exit(1)
})
