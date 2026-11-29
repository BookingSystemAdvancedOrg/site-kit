#!/usr/bin/env node
// Fails the build when an emitted declaration still imports @booqy/brand.
// That name only resolves through the tsconfig paths alias (src/vendor/brand)
// and is not published, so a site's typecheck would fail with TS2307.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const dist = new URL('../dist', import.meta.url).pathname
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.d.ts') ? [path] : []
  })
const hits = walk(dist).filter((file) => /from ['"]@booqy\/brand['"]|import\(['"]@booqy\/brand['"]\)/.test(readFileSync(file, 'utf8')))
if (hits.length) {
  console.error(`@booqy/brand in published declarations:\n${hits.map((f) => `  ${relative(dist, f)}`).join('\n')}`)
  process.exit(1)
}
console.log('declarations: no @booqy/brand imports')
