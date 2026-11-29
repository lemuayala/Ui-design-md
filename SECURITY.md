# Security Policy

## Supported versions

Only the latest published version of `@lemuayala/ui-forge-core` and `@lemuayala/ui-forge-mcp`
receives security fixes.

## Reporting a vulnerability

Please **do not open a public issue**. Report vulnerabilities privately through
[GitHub Security Advisories](https://github.com/lemuayala/Ui-design-md/security/advisories/new).
Include the affected package and version, steps to reproduce, and the impact you expect.

You will receive an acknowledgement within a few days. Once a fix is published, the advisory is made public
with credit to you unless you prefer otherwise.

## Supply chain

Packages are published from GitHub Actions using npm Trusted Publishing (OIDC) with provenance attestations,
and the MCP server manifest is verified with Sigstore Cosign before publishing to the official MCP Registry.
Every release links back to the exact commit and workflow run that built it, with no long-lived npm tokens.
