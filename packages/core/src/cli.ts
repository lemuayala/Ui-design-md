#!/usr/bin/env node
import { runUiForgeCli } from './cli-runner.js'

const code = runUiForgeCli(process.argv.slice(2), {
  cwd: process.cwd(),
  stdout: (msg) => process.stdout.write(`${msg}\n`),
  stderr: (msg) => process.stderr.write(`${msg}\n`),
})

process.exit(code)
