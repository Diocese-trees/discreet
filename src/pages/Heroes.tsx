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

function GenRow({ label, sub, seats }: { label: string; sub: string; seats: Seat[] }) {
  return (
    <Reveal>
      <div className="hall-rowhead">
        <span className="mono-label">{label}</span>
        <span className="mono-label faint">{sub}</span>
      </div>
      <div className="hall-grid">
        {seats.map((s) => <HallCard key={s.n} s={s} />)}
      </div>
    </Reveal>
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

      {/* expanded heroes: domain directory */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(30px, 4vw, 54px)' }}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="mono-label">EXPANDED HEROES / {domainDirectory.length} DOMAINS</span>
              <span className="mono-label faint" style={{ display: 'block', marginTop: 4 }}>HOVER OR FOCUS ANY CARD FOR FULL INTRO</span>
            </div>
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
            >
              {expanded ? 'COLLAPSE ROSTER' : 'EXPAND FULL ROSTER'}
              {expanded ? <ChevronUp size={14} strokeWidth={1.6} /> : <ChevronDown size={14} strokeWidth={1.6} />}
            </button>
          </div>
          {expanded && domainDirectory.map((g) => (
            <GenRow key={g.code} label={`${g.code} · ${g.domain} / ${String(g.members.length).padStart(2, '0')}`} sub="DOMAIN DIRECTORY" seats={g.members} />
          ))}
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
