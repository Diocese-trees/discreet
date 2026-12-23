import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react'
import { PageHead, ArrowLink, Reveal, SmartImg } from '../components/UI'
import { asset } from '../lib/asset'
import { foundations, genZ, millennials, genX, domainDirectory, legacyMentions, type Seat } from '../data/heroes'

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
        kicker="THE HALL OF HEROES / THE BAR WE INTEND TO MATCH"
        title={<>THE<br />HEROES.</>}
        lede={
          <>
            DISCREET’s major goal is parity: to achieve the feats once achieved by heroes. Twenty seats stand in this hall. Fifteen are held. Four are still open. One, in the center, is reserved for you.
          </>
        }
        ghost="THE FEAT IS THE STANDARD."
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
          </Reveal>
        </div>
      </section>

      {/* the hall: fifteen seats across three generations */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(30px, 4vw, 54px)' }}>
          <GenRow label="GEN Z / 05 SEATS" sub="B. 1997 ONWARD" seats={genZ} />
          <GenRow label="MILLENNIALS / 05 SEATS" sub="B. 1981 to 1996" seats={millennials} />
          <GenRow label="GEN X / 05 SEATS" sub="B. 1965 to 1980" seats={genX} />
          <div className="flex flex-wrap items-center justify-between gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBottom: 14 }}>
            <div>
              <span className="mono-label">DOMAIN DIRECTORY / {domainDirectory.length} GROUPS</span>
              <span className="mono-label faint" style={{ display: 'block', marginTop: 4 }}>SCROLL TO EXPLORE · HOVER OR FOCUS FOR 2-LINE BALLOON TIP</span>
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
          <GenRow label="LEGACY MENTIONS / 10" sub="PHILOSOPHY, SCIENCE & STRATEGY" seats={legacyMentions} />
        </div>
      </section>

      {/* the open row: four question marks and the seat that is yours */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="hall-rowhead">
              <span className="mono-label">THE OPEN ROW / 05 SEATS</span>
              <span className="mono-label faint">FOUR UNWRITTEN · ONE RESERVED</span>
            </div>
            <div className="hall-grid">
              {['16', '17'].map((n) => <OpenSeat key={n} n={n} />)}
              <YouCard />
              {['19', '20'].map((n) => <OpenSeat key={n} n={n} />)}
            </div>
          </Reveal>

          <div className="flex flex-wrap gap-3" style={{ marginTop: 30 }}>
            <ArrowLink to="/roadmap" solid>Claim the center seat</ArrowLink>
            <ArrowLink to="/mission-vision-goal">Back to the goal</ArrowLink>
          </div>
        </div>
      </section>

      {/* restated, once */}
      <section className="section" style={{ paddingBlock: 0 }}>
        <div className="relative" style={{ minHeight: 'min(56vh, 480px)', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#000', color: '#fff' }}>
          <div className="wrap relative" style={{ paddingBlock: 'clamp(48px,6vw,80px)' }}>
            <span className="mono-label" style={{ color: '#9e9e9e' }}>THE MAJOR GOAL / RESTATED</span>
            <h2 className="display" style={{ fontSize: 'clamp(2rem,4.4vw,4.2rem)', marginTop: 16, maxWidth: 900, lineHeight: .94 }}>
              NOT TO ADMIRE THE HEROES.<br />
              TO <span className="outline-fg" style={{ WebkitTextStrokeColor: '#fff' }}>MATCH</span> THEM.
            </h2>
            <div className="flex flex-wrap gap-3" style={{ marginTop: 24 }}>
              <Link to="/roadmap" className="btn" style={{ borderColor: 'rgba(255,255,255,.3)', color: '#fff' }}>
                GET YOUR ROADMAP <ArrowRight size={15} strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function OpenSeat({ n }: { n: string }) {
  return (
    <article className="hall-card hall-q">
      <div className="hall-plate hall-plate--q" aria-hidden="true">
        <span className="display">?</span>
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="mono-label faint">{n}</span>
          <span className="mono-label">OPEN SEAT</span>
        </div>
        <h3 className="display hall-name">UNWRITTEN</h3>
      </div>
      <p className="hall-feat">The next name in this row is not decided yet. It could be yours.</p>
    </article>
  )
}

function YouCard() {
  return (
    <article className="hall-card hall-you">
      <div className="hall-plate hall-plate--you" aria-hidden="true">
        <span className="display">YOU</span>
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="mono-label">SEAT 18</span>
          <span className="mono-label">RESERVED</span>
        </div>
        <h3 className="display hall-name" style={{ fontSize: 'clamp(1.4rem, 2vw, 2rem)' }}>BE YOUR OWN HERO.</h3>
        <div className="hall-years" style={{ opacity: .7 }}>~yourself</div>
      </div>
      <p className="hall-feat">The center seat is not empty. It is held for the reader: the person this whole hall is built to provoke.</p>
    </article>
  )
}
