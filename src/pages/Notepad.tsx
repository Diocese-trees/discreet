import { useEffect, useState } from 'react'
import { Download, Trash2 } from 'lucide-react'
import { PageHead } from '../components/UI'

type StorageMode = 'local' | 'session'
type FontMode = 'discreet' | 'system'

const KEY = 'discreet-notepad-v1'

export default function Notepad() {
  const [storageMode, setStorageMode] = useState<StorageMode>('local')
  const [fontMode, setFontMode] = useState<FontMode>('discreet')
  const [text, setText] = useState<string>(() => {
    try {
      return window.localStorage.getItem(KEY) ?? ''
    } catch {
      return ''
    }
  })

  useEffect(() => {
    try {
      const store = storageMode === 'local' ? window.localStorage : window.sessionStorage
      store.setItem(KEY, text)
    } catch {}
  }, [text, storageMode])

  useEffect(() => {
    if (storageMode !== 'local') return
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY && e.newValue !== null) setText(e.newValue)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [storageMode])

  function downloadFile(ext: 'md' | 'txt') {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `discreet-note.${ext}`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <PageHead
        n="NP"
        kicker="UNLISTED ZERO-DATA TOOL / FOOTER ACCESS ONLY"
        title="NOTEPAD."
        lede="Plain-text and Markdown scratchpad. Zero accounts. Zero servers. Stays strictly in your browser."
        ghost="WRITE FIRST. DECIDE SECOND."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div className="flex flex-wrap items-center justify-between gap-3" style={{ marginBottom: 16 }}>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="chip" data-active={storageMode === 'local'} onClick={() => setStorageMode('local')}>
                LOCAL STORAGE
              </button>
              <button type="button" className="chip" data-active={storageMode === 'session'} onClick={() => setStorageMode('session')}>
                SESSION ONLY
              </button>
              <button type="button" className="chip" data-active={fontMode === 'discreet'} onClick={() => setFontMode('discreet')}>
                DISCREET FONT
              </button>
              <button type="button" className="chip" data-active={fontMode === 'system'} onClick={() => setFontMode('system')}>
                SYSTEM FONT
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn btn--sm" onClick={() => downloadFile('md')}>
                <Download size={13} strokeWidth={1.6} /> .MD
              </button>
              <button type="button" className="btn btn--sm" onClick={() => downloadFile('txt')}>
                <Download size={13} strokeWidth={1.6} /> .TXT
              </button>
              <button type="button" className="btn btn--sm" onClick={() => setText('')}>
                <Trash2 size={13} strokeWidth={1.6} /> CLEAR
              </button>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={18}
            placeholder="# Notes\n\nStart writing..."
            style={{
              width: '100%',
              padding: 20,
              border: '1px solid var(--line)',
              background: 'var(--surface)',
              color: 'var(--fg)',
              fontFamily: fontMode === 'discreet' ? 'var(--font-active-body, "IBM Plex Serif", serif)' : 'system-ui, -apple-system, sans-serif',
              fontSize: '1rem',
              lineHeight: 1.7,
              resize: 'vertical',
            }}
          />
          <div className="mono-label faint" style={{ marginTop: 10 }}>
            {text.length} CHARS · STORED IN {storageMode.toUpperCase()}STORAGE
          </div>
        </div>
      </section>
    </>
  )
}
