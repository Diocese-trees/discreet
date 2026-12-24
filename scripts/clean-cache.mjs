import { rmSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const TARGETS = [
  'node_modules/.vite',
  '.vite',
  'dist',
  'dist-pages',
  'dist-offline',
]

let removed = 0
for (const rel of TARGETS) {
  const full = resolve(process.cwd(), rel)
  if (existsSync(full)) {
    rmSync(full, { recursive: true, force: true })
    console.log(`removed: ${rel}`)
    removed++
  }
}

console.log(removed ? `Vite cache & dist cleaned (${removed} path(s)).` : 'Already clean (0 paths removed).')
