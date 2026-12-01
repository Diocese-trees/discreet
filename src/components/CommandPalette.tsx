import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, CornerDownLeft } from 'lucide-react'
import { pages } from '../data/site'
import { foundations, genZ, millennials, genX } from '../data/heroes'

type Entry = { id: string; label: string; sub: string; to: string; group: string }

const HERO_ENTRIES: Entry[] = [...foundations, ...genZ, ...millennials, ...genX].map((h) => ({
  id: `hero-${h.n}`,
  label: h.name,
  sub: `${h.tag} · THE HALL OF HEROES`,
  to: '/heroes',
  group: 'Heroes',
}))

const PAGE_ENTRIES: Entry[] = pages.map((p) => ({
  id: `page-${p.n}`,
  label: p.label,
  sub: p.desc,
  to: p.path,
  group: 'Pages',
}))

const ENTRIES: Entry[] = [...PAGE_ENTRIES, ...HERO_ENTRIES]

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    const pool = term
      ? ENTRIES.filter((e) => `${e.label} ${e.sub} ${e.group}`.toLowerCase().includes(term))
      : ENTRIES
    return pool.slice(0, 40)
  }, [q])

  useEffect(() => { setActive(0) }, [q])

  useEffect(() => {
    if (!open) return
    setQ('')
    const t = window.setTimeout(() => inputRef.current?.focus(), 30)
    document.body.style.overflow = 'hidden'
    return () => { window.clearTimeout(t); document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(i + 1, results.length - 1)) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)) }
      if (e.key === 'Enter') {
        const pick = results[active]
        if (pick) { e.preventDefault(); navigate(pick.to); onClose() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, results, active, navigate, onClose])

  if (!open) return null

  return (
    <div className="cmdk-backdrop" onClick={onClose} role="presentation">
      <div
        className="cmdk"
        role="dialog"
        aria-modal="true"
        aria-label="Jump to a page or a hero"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cmdk-input">
          <Search size={15} strokeWidth={1.6} aria-hidden />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Jump to a page, a master or a hero"
            aria-label="Search the site"
            aria-controls="cmdk-results"
            aria-activedescendant={results[active] ? `cmdk-${results[active].id}` : undefined}
            role="combobox"
            aria-expanded="true"
          />
          <span className="cmdk-esc">ESC</span>
        </div>

        <div className="cmdk-results" id="cmdk-results" role="listbox" aria-label="Results">
          {results.length === 0 ? (
            <div className="cmdk-empty mono-label faint">No match. Try a page name, a domain or a hero.</div>
          ) : (
            results.map((r, i) => (
              <button
                key={r.id}
                id={`cmdk-${r.id}`}
                role="option"
                aria-selected={i === active}
                className="cmdk-item"
                data-active={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => { navigate(r.to); onClose() }}
              >
                <span className="cmdk-group mono-label faint">{r.group}</span>
                <span className="cmdk-label">{r.label}</span>
                <span className="cmdk-sub">{r.sub}</span>
              </button>
            ))
          )}
        </div>

        <div className="cmdk-foot">
          <span className="mono-label faint"><CornerDownLeft size={11} strokeWidth={1.6} /> OPEN</span>
          <span className="mono-label faint">↑ ↓ MOVE</span>
          <span className="mono-label faint">ESC CLOSE</span>
        </div>
      </div>
    </div>
  )
}

export function useCommandPalette() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return { open, setOpen }
}
