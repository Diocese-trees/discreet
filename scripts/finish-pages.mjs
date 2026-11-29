import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

// GitHub Pages build lives at /<repo>/ so every URL must stay relative.
const file = resolve('dist-pages/index.html')
let html = readFileSync(file, 'utf8')

html = html.replace('<base href="/" />', '<base href="./" />')
html = html.replace(
  /<link\b[^>]*rel="icon"[^>]*href="\/favicon\.svg"[^>]*>/,
  '<link rel="icon" href="./favicon.svg" type="image/svg+xml" />',
)
html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*>\s*/g, '')

writeFileSync(file, html)
console.log('pages html patched:', /<base href="\.\/"/.test(html) ? 'base ./' : 'base NOT patched')