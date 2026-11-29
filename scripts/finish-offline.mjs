import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const file = resolve('dist-offline/index.html')
let html = readFileSync(file, 'utf8')

// Relative base so assets resolve next to the HTML file.
html = html.replace('<base href="/" />', '<base href="./" />')

// Turn the hashed module entry into a deferred classic script so file:// works.
html = html.replace(
  /<script\b[^>]*src="([^"]+)"[^>]*><\/script>/g,
  (tag, src) => (src.includes('app.js') ? `<script defer src="${src}"></script>` : tag),
)

// Strip any modulepreload links that would still be fetched as modules.
html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*>\s*/g, '')

writeFileSync(file, html)
console.log('offline html patched:', html.match(/<script[^>]*app\.js[^>]*>/)?.[0] ?? 'NO SCRIPT TAG')