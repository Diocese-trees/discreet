import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { PageHead, Reveal, SmartImg } from '../components/UI'
import { foundations, domainDirectory, type Seat } from '../data/heroes'

/* The hall. Twenty seats: fifteen held by the highest pedigree Pakistan
   has produced across code, design, business, music, art, literature and
   startup, four still open, one in the center reserved for the reader. */
function HallCard({ s }: { s: Seat }) {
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
    </article>
  )
}

export default function Heroes() {
  const [expanded, setExpanded] = useState(true)
  return (
    <>
      <PageHead
        n="05"
        kicker=""
        title="THE HEROES."
        lede="Parity with the feats of Pakistan's heroes. One seat is reserved for you."
      />

      {/* the foundations: the four the goal is named after */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="hall-rowhead">
              <span className="mono-label">THE FOUNDATIONS / 04</span>
              <span className="mono-label faint">THE GOAL IS NAMED AFTER THEM</span>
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

      {/* 4 subtle hairline connectors dropping from Foundations into the Expanded Grid */}
      <div className="wrap" aria-hidden="true" style={{ paddingBlock: 0 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            borderBottom: '1px solid var(--line)',
            height: 28,
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'center' }}>
              <span style={{ width: 1, height: '100%', background: 'var(--line)' }} />
            </div>
          ))}
        </div>
      </div>

      {/* expanded heroes: 5-column grid with seamless expand */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(24px, 3vw, 40px)' }}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="mono-label">EXPANDED HEROES / {domainDirectory.reduce((sum, g) => sum + g.members.length, 0)} ENTRIES</span>
              <span className="mono-label faint" style={{ display: 'block', marginTop: 4 }}>5-COLUMN GRID · HOVER FOR COMPACT INTRO</span>
            </div>
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
            >
              {expanded ? 'COLLAPSE TO 5x2' : 'EXPAND ALL HEROES'}
              {expanded ? <ChevronUp size={14} strokeWidth={1.6} /> : <ChevronDown size={14} strokeWidth={1.6} />}
            </button>
          </div>
          <div
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
            style={expanded ? { maxHeight: '75vh', overflowY: 'auto', paddingRight: 4 } : undefined}
          >
            {(expanded
              ? domainDirectory.flatMap((g) => g.members)
              : domainDirectory.flatMap((g) => g.members).slice(0, 10)
            ).map((s) => (
              <HallCard key={s.n} s={s} />
            ))}
          </div>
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
