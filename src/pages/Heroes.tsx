import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Maximize2, Minimize2 } from 'lucide-react'
import { PageHead, Reveal, SmartImg } from '../components/UI'
import { foundations, domainDirectory, type Seat } from '../data/heroes'

function HallCard({ s }: { s: Seat }) {
  const [tipOpen, setTipOpen] = useState(false)
  const timerRef = useRef<number | null>(null)

  const openTip = () => {
    setTipOpen(true)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setTipOpen(false), 3500)
  }

  const closeTip = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    setTipOpen(false)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <article
      className="hall-card hero-balloon-host"
      tabIndex={0}
      onMouseEnter={openTip}
      onMouseLeave={closeTip}
      onFocus={openTip}
      onBlur={closeTip}
    >
      <div
        className="hero-balloon"
        role="tooltip"
        style={tipOpen ? { opacity: 1, visibility: 'visible', transform: 'translateY(0)' } : { opacity: 0, visibility: 'hidden' }}
      >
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
    </article>
  )
}

function EmptySlot({ id }: { id: string }) {
  return (
    <article className="hall-card opacity-45" aria-hidden="true">
      <div className="hall-plate">
        <span className="display">+</span>
      </div>
      <div>
        <span className="mono-label faint">{id}</span>
        <h3 className="display hall-name">OPEN</h3>
      </div>
    </article>
  )
}

export default function Heroes() {
  const [expanded, setExpanded] = useState(false)
  const railRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const scrollDomain = (code: string) => {
    const el = railRefs.current[code]
    if (el) el.scrollBy({ left: 320, behavior: 'smooth' })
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

      {/* domain directory: small global expand icon on MUSIC + empty frames + per-domain scroll button */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(28px, 4vw, 44px)' }}>
          {domainDirectory.map((g, gIdx) => {
            const totalSlots = expanded ? Math.max(10, Math.ceil(g.members.length / 5) * 5) : 5
            const emptyCount = Math.max(0, totalSlots - g.members.length)
            return (
              <div key={g.code}>
                <div className="flex items-center justify-between gap-3" style={{ marginBottom: 16 }}>
                  <div className="flex items-center gap-2.5">
                    <span className="mono-label">{g.domain}</span>
                    {gIdx === 0 && (
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ width: 26, height: 26 }}
                        onClick={() => setExpanded((v) => !v)}
                        aria-expanded={expanded}
                        title={expanded ? 'Collapse all domains' : 'Expand all domains'}
                        aria-label={expanded ? 'Collapse all domains' : 'Expand all domains'}
                      >
                        {expanded ? <Minimize2 size={13} strokeWidth={1.8} /> : <Maximize2 size={13} strokeWidth={1.8} />}
                      </button>
                    )}
                  </div>
                  {expanded && (
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ width: 26, height: 26 }}
                      onClick={() => scrollDomain(g.code)}
                      title={`Scroll ${g.domain}`}
                      aria-label={`Scroll ${g.domain}`}
                    >
                      <ChevronRight size={14} strokeWidth={1.8} />
                    </button>
                  )}
                </div>
                <div
                  ref={(el) => { railRefs.current[g.code] = el }}
                  className={
                    expanded
                      ? 'flex gap-4 overflow-x-auto pb-2'
                      : 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5'
                  }
                >
                  {(expanded ? g.members : g.members.slice(0, 5)).map((s) => (
                    <div key={s.n} className={expanded ? 'w-[220px] shrink-0' : undefined}>
                      <HallCard s={s} />
                    </div>
                  ))}
                  {Array.from({ length: emptyCount }).map((_, idx) => (
                    <div key={`${g.code}-empty-${idx}`} className={expanded ? 'w-[220px] shrink-0' : undefined}>
                      <EmptySlot id={`OPEN`} />
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* you can be a hero: formula + open row (4 ? seats + YOU) */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div style={{ marginBottom: 28 }}>
              <h2
                className="display"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.6rem)', lineHeight: 0.96, marginBottom: 10 }}
              >
                YOU CAN BE A HERO.
              </h2>
              <p
                className="mono-label"
                style={{ fontSize: 'clamp(0.75rem, 1.1vw, 0.92rem)', letterSpacing: '0.14em' }}
              >
                DREAM + PURPOSE × ROADMAP / WILL = HERO
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {['01', '02'].map((n) => (
                <article key={n} className="hall-card hall-q">
                  <div className="hall-plate hall-plate--q" aria-hidden="true">
                    <span className="display">?</span>
                  </div>
                  <div>
                    <span className="mono-label faint">{n}</span>
                    <h3 className="display hall-name">UNWRITTEN</h3>
                  </div>
                </article>
              ))}
              <article className="hall-card hall-you">
                <div className="hall-plate hall-plate--you" aria-hidden="true">
                  <span className="display">YOU</span>
                </div>
                <div>
                  <span className="mono-label">CENTER</span>
                  <h3 className="display hall-name">YOUR SEAT.</h3>
                </div>
              </article>
              {['04', '05'].map((n) => (
                <article key={n} className="hall-card hall-q">
                  <div className="hall-plate hall-plate--q" aria-hidden="true">
                    <span className="display">?</span>
                  </div>
                  <div>
                    <span className="mono-label faint">{n}</span>
                    <h3 className="display hall-name">UNWRITTEN</h3>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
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
