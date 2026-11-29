import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

// Build an offline-safe copy of `dist`: the only change is the document base,
// so every relative asset resolves inside the extracted folder when opened
// directly from disk (file://). The app itself switches to HashRouter there.
rmSync('dist-offline', { recursive: true, force: true })
cpSync('dist', 'dist-offline', { recursive: true })

const file = 'dist-offline/index.html'
const html = readFileSync(file, 'utf8')
if (!html.includes('<base href="/" />')) {
  throw new Error('Expected <base href="/" /> in dist/index.html')
}
writeFileSync(file, html.replace('<base href="/" />', '<base href="./" />'))
console.log('dist-offline ready (base href="./")')