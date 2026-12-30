import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'

const notHere = {
  // It also needs a built native app, so it is never run here.
  'native picker consumes the complete gesture and releases input on cancel/disconnect': 'needs a running macOS app'
}
const files = readdirSync('test')
  .filter((file) => file.endsWith('.test.mjs'))
  .sort()
const unit = files.filter((file) => !/(^|\.)integration\.test\.mjs$/.test(file))
for (const file of files) if (!unit.includes(file)) console.log(`NOT RUN: ${file} (needs a connected device or running app)`)
const excluded = Object.entries(notHere).filter(([, reason]) => reason)
for (const [name, reason] of excluded) console.log(`NOT RUN: ${name} (${reason})`)
const skip = excluded.flatMap(([name]) => ['--test-skip-pattern', name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')])
if (!unit.length) throw new Error('No unit tests found')
execFileSync(process.execPath, ['--test', '--test-concurrency=1', ...skip, ...unit.map(file => 'test/' + file)], { stdio: 'inherit' })
