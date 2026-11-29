import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { describe, expect, it } from 'vitest'
import { createUiForgeMcpServer, printMcpClientConfig } from '../server'

describe('@lemuayala/ui-forge-mcp Server (end-to-end InMemoryTransport)', () => {
  it('serves resources and executes all 4 MCP tools over protocol', async () => {
    const configJson = JSON.parse(printMcpClientConfig())
    expect(configJson.mcpServers['ui-forge'].args).toContain('@lemuayala/ui-forge-mcp')

    const server = createUiForgeMcpServer()
    const client = new Client({ name: 'test-client', version: '1.0.0' })
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair()

    await Promise.all([server.connect(serverTransport), client.connect(clientTransport)])

    const { tools } = await client.listTools()
    expect(tools.map((t: { name: string }) => t.name).sort()).toEqual([
      'audit_and_fix_contrast',
      'compile_design_md',
      'export_design_tokens',
      'list_design_systems',
    ])

    const { resources } = await client.listResources()
    expect(resources.map((r: { uri: string }) => r.uri).sort()).toEqual([
      'uiforge://catalog/systems',
      'uiforge://spec/rules',
    ])

    const catalogRes = await client.readResource({ uri: 'uiforge://catalog/systems' })
    expect(catalogRes.contents[0] && 'text' in catalogRes.contents[0]).toBe(true)

    const rulesRes = await client.readResource({ uri: 'uiforge://spec/rules' })
    expect(rulesRes.contents[0] && 'text' in rulesRes.contents[0]).toBe(true)

    const listRes = await client.callTool({
      name: 'list_design_systems',
      arguments: { search: 'linear' },
    })
    const listText = (listRes.content as Array<{ type: string; text: string }>)[0].text
    expect(JSON.parse(listText).brandSystems[0].id).toBe('linear')

    const compileRes = await client.callTool({
      name: 'compile_design_md',
      arguments: {
        brand: 'anthropic',
        ui: 'dashboard',
        stack: 'next',
        primaryColor: '#cbd5e1',
        autoFixContrast: true,
      },
    })
    const compiled = JSON.parse(
      (compileRes.content as Array<{ type: string; text: string }>)[0].text,
    )
    expect(compiled.designMd).toContain('## 1.')
    expect(compiled.wcagAudit.passesAA).toBe(true)

    for (const format of ['css', 'tailwind-v4', 'w3c-json'] as const) {
      const tokRes = await client.callTool({
        name: 'export_design_tokens',
        arguments: { format, brand: 'stripe' },
      })
      const tok = JSON.parse((tokRes.content as Array<{ type: string; text: string }>)[0].text)
      expect(tok.code.length).toBeGreaterThan(50)
    }

    const auditRes = await client.callTool({
      name: 'audit_and_fix_contrast',
      arguments: { foregroundHex: '#93c5fd', backgroundHex: '#ffffff', minRatio: 4.5 },
    })
    const audit = JSON.parse((auditRes.content as Array<{ type: string; text: string }>)[0].text)
    expect(audit.fixedRatio).toBeGreaterThanOrEqual(4.5)

    const badAudit = await client.callTool({
      name: 'audit_and_fix_contrast',
      arguments: { foregroundHex: 'invalid', backgroundHex: '#ffffff' },
    })
    expect(badAudit.isError).toBe(true)

    await client.close()
  })
})
