import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8')

const heading = `## [${pkg.version}]`
if (!changelog.includes(heading)) {
  console.error(`Missing ${heading} in CHANGELOG.md`)
  process.exit(1)
}
console.log(`Found ${heading} in CHANGELOG.md`)
