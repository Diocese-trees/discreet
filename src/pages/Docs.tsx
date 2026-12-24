import { useMemo, useState, type ReactNode } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PanelLeft, ZoomIn, ZoomOut, Maximize2, ExternalLink } from 'lucide-react'

const DOCS_SITE_URL = 'https://diocese-trees.github.io/discreet-documentation/'

const rawModules = import.meta.glob<string>('../../docs/editorial-v2/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

interface DocEntry {
  id: string
  slug: string
  filename: string
  title: string
  subtitle: string
  body: string[]
}

function toSlug(id: string): string {
  return id.replace(/^\d+_/, '').toLowerCase().replace(/_/g, '-')
}

function splitHeader(raw: string): { title: string; subtitle: string } {
  const m = raw.match(/^(.+?)\s*[·.\-]\s+(.+)$/)
  if (m && /D\s*I\s*S\s*C\s*R\s*E\s*E\s*T/i.test(m[1])) {
    return { title: m[1].trim(), subtitle: m[2].trim() }
  }
  return { title: raw.trim(), subtitle: '' }
}

function parseDoc(filename: string, md: string): DocEntry {
  const id = filename.replace(/\.md$/, '')
  const lines = md.replace(/\r\n/g, '\n').split('\n')
  let title = id.replace(/_/g, ' ')
  let subtitle = 'Official D I S C R E E T documentation.'
  const body: string[] = []
  let gotTitle = false

  for (const raw of lines) {
    const line = raw.trim()
    if (!line || line === '---') continue
    if (line.startsWith('# ') && !gotTitle) {
      const split = splitHeader(line.slice(2))
      title = split.title
      if (split.subtitle) subtitle = split.subtitle
      gotTitle = true
      continue
    }
    body.push(line)
  }
  return { id, slug: toSlug(id), filename, title, subtitle, body }
}

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="border px-1 py-0.5 font-mono text-[12px]"
          style={{ borderColor: 'var(--line)' }}
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

function renderBlocks(lines: string[]): ReactNode[] {
  const nodes: ReactNode[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('|')) {
      const rows: string[][] = []
      while (i < lines.length && lines[i].startsWith('|')) {
        const cur = lines[i]
        if (!/^\|[\s:|-]+\|$/.test(cur)) {
          rows.push(cur.split('|').slice(1, -1).map((c) => c.trim()))
        }
        i++
      }
      if (rows.length > 0) {
        const [head, ...rest] = rows
        nodes.push(
          <div key={`tbl-${i}`} className="my-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr>
                  {head.map((cell, ci) => (
                    <th
                      key={ci}
                      className="border-b py-2 pr-3 text-[10px] font-bold uppercase tracking-[0.12em] opacity-70"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      {renderInline(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rest.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="border-b py-2 pr-3 align-top"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }
      continue
    }
    if (line.startsWith('## ')) {
      nodes.push(
        <h2
          key={i}
          className="mt-6 text-2xl leading-tight tracking-[0.08em]"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          {line.slice(3)}
        </h2>
      )
    } else if (line.startsWith('### ')) {
      nodes.push(
        <h3
          key={i}
          className="mt-4 text-lg leading-tight tracking-[0.06em]"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          {line.slice(4)}
        </h3>
      )
    } else if (line.startsWith('> ')) {
      nodes.push(
        <blockquote
          key={i}
          className="border-l-2 py-2 pl-4 italic opacity-90"
          style={{ borderColor: 'var(--fg)' }}
        >
          {renderInline(line.slice(2))}
        </blockquote>
      )
    } else if (line.startsWith('- ')) {
      nodes.push(
        <li key={i} className="ml-5 list-disc">
          {renderInline(line.slice(2))}
        </li>
      )
    } else {
      nodes.push(<p key={i}>{renderInline(line)}</p>)
    }
    i++
  }
  return nodes
}

export default function Docs() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )
  const [zoom, setZoom] = useState(1)

  const docs = useMemo<DocEntry[]>(() => {
    return Object.entries(rawModules)
      .map(([path, content]) => {
        const filename = path.split('/').pop() || path
        return parseDoc(filename, content)
      })
      .sort((a, b) => a.filename.localeCompare(b.filename))
  }, [])

  const activeIndex = Math.max(0, slug ? docs.findIndex((d) => d.slug === slug) : 0)
  const active = docs[activeIndex]

  const selectDoc = (nextSlug: string) => {
    navigate(`/docs/${nextSlug}`)
  }

  return (
    <section
      className="min-h-screen w-full"
      style={{ background: 'var(--bg)', color: 'var(--fg)' }}
    >
      <div className="flex min-h-[calc(100vh-64px)]">
        {/* Collapsible Sidebar */}
        <aside
          className={`shrink-0 border-r transition-all duration-200 ${
            collapsed ? 'w-0 overflow-hidden border-r-0 p-0 opacity-0' : 'w-64 p-5 opacity-100'
          }`}
          style={{ borderColor: 'var(--line)', scrollbarWidth: 'none' }}
        >
          <div
            className="mb-3 text-xs tracking-[0.14em] opacity-65"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            INDEX ({docs.length} DOCUMENTS)
          </div>
          <nav className="flex flex-col gap-1.5" aria-label="Documentation index">
            {docs.map((d) => {
              const isActive = d.id === active?.id
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => selectDoc(d.slug)}
                  className={`w-full cursor-pointer border px-3 py-2 text-left text-[11px] tracking-[0.08em] transition ${
                    isActive ? 'font-bold' : 'opacity-70 hover:opacity-100'
                  }`}
                  style={{
                    borderColor: isActive ? 'var(--line)' : 'transparent',
                    background: isActive ? 'var(--surface, transparent)' : 'transparent',
                    fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                  }}
                >
                  {d.id.replace(/_/g, ' ')}
                </button>
              )
            })}
          </nav>

          <div
            className="mt-6 flex flex-col gap-2 border-t pt-4 text-[11px]"
            style={{ borderColor: 'var(--line)', fontFamily: "'IBM Plex Sans', system-ui, sans-serif" }}
          >
            <button
              type="button"
              onClick={() => selectDoc('privacy-policy')}
              className="cursor-pointer text-left underline underline-offset-4 opacity-80 hover:opacity-100"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => selectDoc('terms-and-conditions')}
              className="cursor-pointer text-left underline underline-offset-4 opacity-80 hover:opacity-100"
            >
              Terms &amp; Conditions
            </button>
            <a
              href={DOCS_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline underline-offset-4 opacity-80 hover:opacity-100"
            >
              Docs Site <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </aside>

        {/* Main Reading Area */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div
            className="flex items-center justify-between border-b px-6 py-3"
            style={{ borderColor: 'var(--line)' }}
          >
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label="Toggle sidebar"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
              style={{ borderColor: 'var(--line)' }}
            >
              <PanelLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.7, Math.round((z - 0.1) * 10) / 10))}
                aria-label="Zoom out"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: 'var(--line)' }}
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span
                className="min-w-[44px] text-center text-[11px] font-bold tracking-[0.1em] opacity-70"
                style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif" }}
              >
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.5, Math.round((z + 0.1) * 10) / 10))}
                aria-label="Zoom in"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: 'var(--line)' }}
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Fit to page"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border"
                style={{ borderColor: 'var(--line)' }}
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-10 md:px-12">
            {active && (
              <article
                className="mx-auto max-w-3xl border p-8 md:p-10"
                style={{
                  borderColor: 'var(--line)',
                  zoom,
                }}
              >
                <h1
                  className="mb-1.5 text-4xl leading-none tracking-[0.08em]"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {active.title}
                </h1>
                <p
                  className="mb-2 text-sm opacity-75"
                  style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif" }}
                >
                  {active.subtitle}
                </p>
                <div
                  className="mb-6 border-b pb-3 text-[10px] font-bold tracking-[0.14em] uppercase opacity-60"
                  style={{
                    borderColor: 'var(--line)',
                    fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                  }}
                >
                  FILE {String(activeIndex + 1).padStart(2, '0')} / {String(docs.length).padStart(2, '0')} · {active.filename}
                </div>

                <div className="space-y-3 text-sm leading-relaxed">
                  {renderBlocks(active.body)}
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
