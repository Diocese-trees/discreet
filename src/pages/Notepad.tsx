import { useEffect, useRef, useState } from 'react'
import {
  AlignJustify,
  Bold,
  Download,
  Image as ImageIcon,
  Italic,
  Maximize2,
  PanelLeft,
  Plus,
  Strikethrough,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'

const STORAGE_KEY = 'discreet-notes-v2'

interface NoteItem {
  id: string
  title: string
  body: string
  updatedAt: string
}

const FONT_OPTIONS = [
  { label: 'IBM Plex Serif', value: "'IBM Plex Serif', serif" },
  { label: 'IBM Plex Sans', value: "'IBM Plex Sans', system-ui, sans-serif" },
  { label: 'Bebas Neue', value: "'Bebas Neue', sans-serif" },
  { label: 'System Sans', value: 'system-ui, -apple-system, sans-serif' },
  { label: 'Monospace', value: 'ui-monospace, SFMono-Regular, monospace' },
]

function loadNotes(): NoteItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return [
        {
          id: 'note-1',
          title: 'Untitled Note',
          body: '',
          updatedAt: new Date().toISOString(),
        },
      ]
    }
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) return parsed
  } catch {
    // ignore corrupt storage
  }
  return [
    {
      id: 'note-1',
      title: 'Untitled Note',
      body: '',
      updatedAt: new Date().toISOString(),
    },
  ]
}

export default function Notepad() {
  const [notes, setNotes] = useState<NoteItem[]>(loadNotes)
  const [activeId, setActiveId] = useState<string>(() => notes[0]?.id || 'note-1')
  const [collapsed, setCollapsed] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )
  const [lined, setLined] = useState(true)
  const [zoom, setZoom] = useState(1)
  const [font, setFont] = useState(FONT_OPTIONS[0].value)
  const [dirty, setDirty] = useState(false)
  const [savedLabel, setSavedLabel] = useState('Saved locally')
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  const active = notes.find((n) => n.id === activeId) || notes[0]

  // Persist notes locally (offline-first)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
      setSavedLabel('Saved locally')
    } catch {
      setSavedLabel('Storage full')
    }
  }, [notes])

  // Warn before closing tab if there is un-exported text
  useEffect(() => {
    const hasContent = notes.some((n) => n.body.trim().length > 0)
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty && hasContent) {
        e.preventDefault()
        e.returnValue = ''
      }
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [dirty, notes])

  // Sync changes across tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const next = JSON.parse(e.newValue)
          if (Array.isArray(next) && next.length > 0) setNotes(next)
        } catch {
          // ignore
        }
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const updateActive = (patch: Partial<NoteItem>) => {
    setDirty(true)
    setNotes((prev) =>
      prev.map((n) =>
        n.id === active?.id
          ? { ...n, ...patch, updatedAt: new Date().toISOString() }
          : n
      )
    )
  }

  const addNote = () => {
    const item: NoteItem = {
      id: `note-${Date.now()}`,
      title: 'Untitled Note',
      body: '',
      updatedAt: new Date().toISOString(),
    }
    setNotes((prev) => [item, ...prev])
    setActiveId(item.id)
  }

  const deleteNote = (id: string) => {
    if (notes.length <= 1) {
      updateActive({ title: 'Untitled Note', body: '' })
      return
    }
    const next = notes.filter((n) => n.id !== id)
    setNotes(next)
    if (activeId === id) setActiveId(next[0].id)
  }

  const wrapSelection = (marker: string) => {
    const el = textareaRef.current
    if (!el || !active) return
    const start = el.selectionStart
    const end = el.selectionEnd
    const selected = active.body.slice(start, end) || 'text'
    const nextBody =
      active.body.slice(0, start) +
      `${marker}${selected}${marker}` +
      active.body.slice(end)
    updateActive({ body: nextBody })
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(start + marker.length, start + marker.length + selected.length)
    })
  }

  const exportNote = (ext: 'md' | 'txt') => {
    if (!active) return
    const safeName = (active.title || 'discreet-note')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .slice(0, 48)
    const blob = new Blob([active.body], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${safeName}.${ext}`
    a.click()
    URL.revokeObjectURL(url)
    setDirty(false)
  }

  const storageBytes = new Blob([JSON.stringify(notes)]).size
  const storageKb = (storageBytes / 1024).toFixed(1)

  return (
    <section
      className="min-h-screen w-full"
      style={{ background: 'var(--bg)', color: 'var(--fg)' }}
    >
      <div className="flex min-h-[calc(100vh-72px)]">
        {/* Collapsible Notes Sidebar */}
        <aside
          className={`shrink-0 border-r transition-all duration-200 ${
            collapsed ? 'w-0 overflow-hidden border-r-0 p-0 opacity-0' : 'w-64 p-5 opacity-100'
          }`}
          style={{ borderColor: 'var(--line)', scrollbarWidth: 'none' }}
        >
          <div className="mb-3 flex items-center justify-between">
            <span
              className="text-xs tracking-[0.14em] opacity-70"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              TAKE NOTES ({notes.length})
            </span>
            <button
              type="button"
              onClick={addNote}
              aria-label="New note"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center border"
              style={{ borderColor: 'var(--line)' }}
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            {notes.map((n) => {
              const isCurrent = n.id === active?.id
              return (
                <div
                  key={n.id}
                  className="flex items-center justify-between gap-2 border px-2.5 py-2"
                  style={{
                    borderColor: isCurrent ? 'var(--fg)' : 'transparent',
                    opacity: isCurrent ? 1 : 0.72,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(n.id)}
                    className="min-w-0 flex-1 cursor-pointer truncate text-left text-xs"
                    style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif" }}
                  >
                    {n.title || 'Untitled Note'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteNote(n.id)}
                    aria-label="Delete note"
                    className="cursor-pointer opacity-60 hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )
            })}
          </div>

          <div
            className="mt-6 border-t pt-3 text-[11px] opacity-65"
            style={{ borderColor: 'var(--line)', fontFamily: "'IBM Plex Sans', system-ui, sans-serif" }}
          >
            <div>{savedLabel} · Offline ready</div>
            <div className="mt-1">Browser storage: {storageKb} KB</div>
          </div>
        </aside>

        {/* Main Editor Window */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Toolbar */}
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
            style={{ borderColor: 'var(--line)' }}
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCollapsed((c) => !c)}
                aria-label="Toggle sidebar"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: 'var(--line)' }}
              >
                <PanelLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => wrapSelection('**')}
                aria-label="Bold"
                title="Bold"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: 'var(--line)' }}
              >
                <Bold className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => wrapSelection('*')}
                aria-label="Italic"
                title="Italic"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: 'var(--line)' }}
              >
                <Italic className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => wrapSelection('~~')}
                aria-label="Strikethrough"
                title="Strikethrough"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: 'var(--line)' }}
              >
                <Strikethrough className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setLined((l) => !l)}
                aria-label="Toggle lined paper"
                title={lined ? 'Switch to unlined' : 'Switch to lined'}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: lined ? 'var(--fg)' : 'var(--line)' }}
              >
                <AlignJustify className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled
                title="Images coming in a future update"
                aria-label="Images coming soon"
                className="inline-flex h-8 w-8 cursor-not-allowed items-center justify-center border opacity-35"
                style={{ borderColor: 'var(--line)' }}
              >
                <ImageIcon className="h-3.5 w-3.5" />
              </button>
              <select
                value={font}
                onChange={(e) => setFont(e.target.value)}
                aria-label="Font family"
                className="h-8 border bg-transparent px-2 text-xs"
                style={{ borderColor: 'var(--line)', color: 'var(--fg)' }}
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f.label} value={f.value} style={{ color: '#111' }}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.7, Math.round((z - 0.1) * 10) / 10))}
                aria-label="Zoom out"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: 'var(--line)' }}
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[40px] text-center text-[11px] font-bold opacity-70">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.5, Math.round((z + 0.1) * 10) / 10))}
                aria-label="Zoom in"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: 'var(--line)' }}
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Fit to page"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: 'var(--line)' }}
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => exportNote('md')}
                aria-label="Download note"
                title="Download .md"
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 border px-2.5 text-[11px] font-semibold uppercase tracking-[0.08em]"
                style={{ borderColor: 'var(--line)' }}
              >
                <Download className="h-3.5 w-3.5" /> Save
              </button>
            </div>
          </div>

          {/* Paper Canvas */}
          <div className="flex-1 overflow-y-auto px-4 py-8 md:px-10">
            {active && (
              <div
                className="mx-auto max-w-3xl border p-6 md:p-8"
                style={{ borderColor: 'var(--line)', zoom }}
              >
                <input
                  type="text"
                  value={active.title}
                  onChange={(e) => updateActive({ title: e.target.value })}
                  placeholder="Title"
                  aria-label="Note title"
                  className="mb-4 w-full border-b bg-transparent pb-2 text-3xl tracking-[0.06em] outline-none"
                  style={{
                    borderColor: 'var(--line)',
                    fontFamily: "'Bebas Neue', sans-serif",
                    color: 'var(--fg)',
                  }}
                />
                <textarea
                  ref={textareaRef}
                  value={active.body}
                  onChange={(e) => updateActive({ body: e.target.value })}
                  placeholder="Start writing. Everything stays offline in your browser."
                  aria-label="Note body"
                  className="min-h-[60vh] w-full resize-y bg-transparent text-[15px] leading-[28px] outline-none"
                  style={{
                    fontFamily: font,
                    color: 'var(--fg)',
                    backgroundImage: lined
                      ? 'repeating-linear-gradient(to bottom, transparent 0, transparent 27px, var(--line) 27px, var(--line) 28px)'
                      : 'none',
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
