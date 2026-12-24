import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react'
import { PageHead, Reveal, SmartImg } from '../components/UI'
import { foundations, domainDirectory, type Seat } from '../data/heroes'

function HallCard({
  s,
  showMove,
  canLeft,
  canRight,
  onMoveLeft,
  onMoveRight,
}: {
  s: Seat
  showMove?: boolean
  canLeft?: boolean
  canRight?: boolean
  onMoveLeft?: () => void
  onMoveRight?: () => void
}) {
  return (
    <article className="hall-card hero-balloon-host" tabIndex={0}>
      <div className="hero-balloon" role="tooltip">
        <span className="hero-balloon-label">{s.tag}</span>
        <p>{s.feat}</p>
      </div>
      {s.photo ? (
        <div className="hall-photo">
          <SmartImg src={s.photo} alt={s.alt ?? s.name} sizes="(min-width: 1024px) 260px, 45vw" />
        </div>
      ) : (
        <div className="hall-plate" aria-label={`Portrait of ${s.name} pending`}>
          <span className="display">{s.plate}</span>
        </div>
      )}
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="mono-label faint">{s.n}</span>
          <span className="mono-label">{s.tag}</span>
        </div>
        <h3 className="display hall-name">{s.name}</h3>
        {s.years && <div className="hall-years">{s.years}</div>}
      </div>
      <p className="hall-feat">{s.feat}</p>
      {showMove && (
        <div className="mt-2 flex items-center justify-end gap-1.5">
          <button
            type="button"
            className="btn btn--sm"
            disabled={!canLeft}
            onClick={onMoveLeft}
            aria-label={`Move ${s.name} left`}
          >
            <ArrowLeft size={12} strokeWidth={1.6} />
          </button>
          <button
            type="button"
            className="btn btn--sm"
            disabled={!canRight}
            onClick={onMoveRight}
            aria-label={`Move ${s.name} right`}
          >
            <ArrowRight size={12} strokeWidth={1.6} />
          </button>
        </div>
      )}
    </article>
  )
}

export default function Heroes() {
  const [openDomains, setOpenDomains] = useState<Record<string, boolean>>({})
  const [domains, setDomains] = useState(() =>
    domainDirectory.map((g) => ({ ...g, members: [...g.members] }))
  )

  const toggleDomain = (code: string) => {
    setOpenDomains((prev) => ({ ...prev, [code]: !prev[code] }))
  }

  const moveMember = (code: string, index: number, delta: number) => {
    setDomains((prev) =>
      prev.map((g) => {
        if (g.code !== code) return g
        const next = [...g.members]
        const target = index + delta
        if (target < 0 || target >= next.length) return g
        ;[next[index], next[target]] = [next[target], next[index]]
        return { ...g, members: next }
      })
    )
  }

  return (
    <>
      <PageHead
        n="05"
        kicker=""
        title="THE HEROES."
        lede="Parity with the feats of Pakistan's heroes. One seat is reserved for you."
      />

      {/* the 4 main Pakistani heroes (future dedicated pages) */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="hall-rowhead">
              <span className="mono-label">THE FOUNDATIONS / 04</span>
              <span className="mono-label faint">DEDICATED PAGES COMING SOON</span>
            </div>
            <div className="hall-grid hall-grid--4">
              {foundations.map((s) => <HallCard key={s.n} s={s} />)}
            </div>
            <p className="mono-label faint" style={{ marginTop: 22 }}>
              THE HALL OF HEROES / THE BAR WE INTEND TO MATCH
            </p>
          </Reveal>
        </div>
      </section>

      {/* domain directory: per-domain dropdown + reorder controls when expanded */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(28px, 4vw, 44px)' }}>
          {domains.map((g) => {
            const isOpen = !!openDomains[g.code]
            const visible = isOpen ? g.members : g.members.slice(0, 5)
            return (
              <div key={g.code}>
                <div className="flex flex-wrap items-center justify-between gap-3" style={{ marginBottom: 16 }}>
                  <div>
                    <span className="mono-label">{g.code} · {g.domain} / {String(g.members.length).padStart(2, '0')}</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={() => toggleDomain(g.code)}
                    aria-expanded={isOpen}
                  >
                    {isOpen ? 'COLLAPSE' : 'EXPAND ROSTER'}
                    {isOpen ? <ChevronUp size={14} strokeWidth={1.6} /> : <ChevronDown size={14} strokeWidth={1.6} />}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {visible.map((s, idx) => (
                    <HallCard
                      key={s.n}
                      s={s}
                      showMove={isOpen}
                      canLeft={idx > 0}
                      canRight={idx < visible.length - 1}
                      onMoveLeft={() => moveMember(g.code, idx, -1)}
                      onMoveRight={() => moveMember(g.code, idx, 1)}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* minimal footer: omissions policy & breakdown */}
      <section className="section" style={{ paddingBlock: 'clamp(28px, 4vw, 44px)' }}>
        <div className="wrap flex flex-wrap items-center justify-between gap-4" style={{ borderTop: '1px solid var(--line)', paddingTop: 20 }}>
          <span className="mono-label faint">HALL OF HEROES · POLICY &amp; ARCHIVE</span>
          <div className="flex flex-wrap gap-5">
            <Link to="/docs/omissions-policy" className="mono-label" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>
              OMISSIONS POLICY
            </Link>
            <Link to="/docs/heroes-breakdown" className="mono-label" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>
              HEROES BREAKDOWN
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
