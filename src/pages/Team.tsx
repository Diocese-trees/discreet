import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { PageHead, SectionHead, ArrowLink, MaskLine, EASE } from '../components/UI'
import { Monogram, PolarityMeter, Seal } from '../components/Graphics'
import { team, FILTERS, type Member } from '../data/team'

export default function Team() {
  const [params, setParams] = useSearchParams()
  const initialFilter = params.get('filter')
  const [filter, setFilter] = useState<string>(initialFilter && FILTERS.includes(initialFilter) ? initialFilter : 'ALL')
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState<Member | null>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)

  const chooseFilter = (f: string) => {
    setFilter(f)
    setParams(f === 'ALL' ? {} : { filter: f }, { replace: true })
  }

  const filtered = filter === 'ALL' ? team : team.filter((m) => m.filters.includes(filter))
  const core = team.filter((m) => !m.filters.includes('CREATIVE & OPS'))
  const visible = filter === 'ALL' ? (showAll ? team : core) : filtered

  const open = useCallback((m: Member, el: HTMLElement) => {
    lastTrigger.current = el
    setSelected(m)
  }, [])

  const close = useCallback(() => {
    setSelected(null)
    window.requestAnimationFrame(() => lastTrigger.current?.focus?.())
  }, [])

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [selected, close])

  return (
    <>
      <PageHead
        n="12"
        kicker="THE COLLECTIVE / MASTERS · MENTORS · BUILDERS"
        title={<>THE TEAM<br />COLLECTIVE</>}
        lede={
          <>
            Twenty-eight names — six masters, eight mentors and fourteen builders — who chose to build the room they never had. No honorary seats. Every name carries a role, a domain and a standard.
          </>
        }
        ghost="DESIGNED BY AFSHAN SOHRAB · KARACHI, 2026"
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid sm:grid-cols-3" style={{ border: '1px solid var(--line)' }}>
            {[
              ['06', 'MASTERS', 'Gray · Yin · Yang. The centre and its two halves.'],
              ['08', 'MENTORS', 'Working practitioners attached to live modules.'],
              ['14', 'CREATIVE & OPS', 'Media, design, campus, community and logistics.'],
            ].map(([n, label, body], i) => (
              <div key={label} style={{ padding: 'clamp(20px,3vw,34px)', borderLeft: i ? '1px solid var(--line)' : undefined }}>
                <div className="stat-n">{n}</div>
                <div className="mono-label" style={{ marginTop: 10 }}>{label}</div>
                <p className="dim" style={{ fontSize: '.8rem', lineHeight: 1.55, marginTop: 6 }}>{body}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16" style={{ marginTop: 'clamp(38px,5vw,64px)' }}>
            <div>
              <span className="kicker-row">THE GOVERNING IDEA</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.2rem,4.2vw,4rem)', marginTop: 16 }}>
                <MaskLine>ONE ROOM.</MaskLine>
                <MaskLine delay={0.06}><span className="outline-fg">TWENTY-EIGHT HANDS.</span></MaskLine>
              </h2>
            </div>
            <div>
              <p className="lede" style={{ maxWidth: 560 }}>
                The collective is deliberately small and deliberately mixed: strategists beside illustrators, lawyers beside cinematographers, campus liaisons beside AI engineers. Every member is a learner first — that is the only qualification this room recognises.
              </p>
              <p className="em-serif" style={{ fontSize: 'clamp(1.2rem,1.7vw,1.5rem)', lineHeight: 1.4, marginTop: 18 }}>
                “Who do you look for, when the man in the mirror is already staring at you.”
              </p>
              <div className="mono-label faint" style={{ marginTop: 8 }}>— ABDUL HADI LAKHPATWALA, ON RECORD</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <SectionHead
            index="01"
            label="THE COLLECTIVE — 28 NAMES"
            title={<>MEET<br />THE COLLECTIVE.</>}
            aside="Select any name to open a split-drawer preview without leaving this page. Every member also has a standalone landing page."
          />

          <div className="flex flex-wrap gap-2" style={{ marginBottom: 22 }} role="group" aria-label="Filter the collective">
            {FILTERS.map((f) => (
              <button key={f} className="chip" data-active={filter === f} onClick={() => chooseFilter(f)} aria-pressed={filter === f}>
                {f} <span className="faint">/ {f === 'ALL' ? team.length : team.filter((m) => m.filters.includes(f)).length}</span>
              </button>
            ))}
          </div>

          <div className="team-grid">
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((m, i) => (
                <motion.button
                  key={m.slug}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, delay: Math.min(i, 8) * 0.015, ease: EASE }}
                  className="member-card"
                  onClick={(e) => open(m, e.currentTarget)}
                  aria-haspopup="dialog"
                  aria-label={`Open preview for ${m.name}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="mono-chip">{m.initials}</span>
                      <span className="polarity-badge dim">{m.polarityLabel.split('·')[0].trim()}</span>
                    </div>
                    <h3 className="mc-name" style={{ marginTop: 16 }}>{m.name}</h3>
                    <div className="mc-role">{m.role}</div>
                  </div>
                  <div className="mc-foot">
                    <span className="mono-label faint">{m.council}</span>
                    <span className="mono-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      PREVIEW <ArrowRight size={12} strokeWidth={1.5} />
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          {filter === 'ALL' ? (
            <div style={{ marginTop: 24, textAlign: 'center' }}>
              <button type="button" className="btn btn--sm" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
                {showAll ? `SHOW THE CORE ${core.length}` : `SHOW ALL ${team.length} NAMES`} <ArrowRight size={14} strokeWidth={1.5} />
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">
            <div>
              <span className="kicker-row">THE THREE COUNCILS</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>READ THE<br />COUNCIL PAGES.</h2>
              <p className="lede" style={{ marginTop: 16, maxWidth: 440 }}>
                The collective is held together by three councils. Each has a dedicated page explaining what the seat actually does — not just who sits in it.
              </p>
            </div>
            <div>
              {[
                ['GRAY', 'Master of Gray', '/master-of-gray', 'Synthesis · Balance · Law', 'The centre that decides which force a moment needs.'],
                ['YIN', 'Master of Yin', '/master-of-yin', 'Form · Silence · Identity', 'The visual and editorial hand behind every artifact.'],
                ['YANG', 'Master of Yang', '/master-of-yang', 'Action · Ikigai · Momentum', 'The energy that turns a room into a cohort.'],
              ].map(([tag, title, href, domain, body]) => (
                <Link key={href} to={href} className="grid grid-cols-[64px_1fr_auto] items-center gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 18 }}>
                  <span className="mono-label faint">{tag}</span>
                  <span>
                    <span className="display" style={{ fontSize: '1.5rem', display: 'block' }}>{title}</span>
                    <span className="mono-label faint">{domain}</span>
                    <span className="dim" style={{ display: 'block', fontSize: '.76rem', marginTop: 3 }}>{body}</span>
                  </span>
                  <ArrowRight size={16} strokeWidth={1.4} className="dim" />
                </Link>
              ))}
              <div className="mono-label faint" style={{ marginTop: 20, lineHeight: 1.8 }}>
                HONEST CLAIMS ONLY · LINES ATTRIBUTED “ON RECORD” ARE VERBATIM. LINES MARKED “DISCREET OPERATING NOTE” ARE THE COLLECTIVE’S OWN BRIEFS, NOT FABRICATED TESTIMONIALS.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5" style={{ marginTop: 36 }}>
            <Seal className="w-20 h-20" />
            <div>
              <div className="display" style={{ fontSize: 'clamp(1.5rem,2.4vw,2.2rem)' }}>WANT A SEAT AT THIS TABLE?</div>
              <div className="flex flex-wrap gap-3" style={{ marginTop: 12 }}>
                <ArrowLink to="/roadmap" solid>Generate your roadmap</ArrowLink>
                <ArrowLink to="/mentors">Meet the mentors</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected ? (
          <>
            <motion.div
              className="drawer-scrim no-print"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={close}
              aria-hidden
            />
            <motion.aside
              className="member-drawer no-print"
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.name} — preview`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <button className="drawer-close" onClick={close} aria-label="Close preview">
                <X size={17} strokeWidth={1.5} />
              </button>

              <div style={{ marginTop: 10 }}>
                <div className="flex items-center justify-between gap-4">
                  <span className="polarity-badge">{selected.polarityLabel}</span>
                  <span className="mono-label faint">{selected.council}</span>
                </div>

                <div className="flex items-center gap-4" style={{ marginTop: 20 }}>
                  <Monogram initials={selected.initials} polarity={selected.polarity} size={72} />
                  <div>
                    <h2 className="display" style={{ fontSize: 'clamp(1.9rem,4.6vw,2.9rem)', lineHeight: .92 }}>{selected.name}</h2>
                    <div className="ink dim" style={{ fontSize: '.66rem', marginTop: 6 }}>{selected.role}</div>
                  </div>
                </div>

                <div className="mono-label faint" style={{ marginTop: 14 }}>DOMAIN</div>
                <div className="ink" style={{ fontSize: '.78rem', marginTop: 2 }}>{selected.domain}</div>

                <p className="em-serif" style={{ fontSize: 'clamp(1.25rem,2vw,1.6rem)', lineHeight: 1.35, marginTop: 22 }}>
                  “{selected.quote}”
                </p>
                <div className="mono-label faint" style={{ marginTop: 8 }}>{selected.quoteSource}</div>

                <p className="dim" style={{ fontSize: '.84rem', lineHeight: 1.7, marginTop: 18 }}>{selected.bio}</p>

                <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid var(--line)' }}>
                  <div className="mono-label faint" style={{ marginBottom: 14 }}>POLARITY BALANCE</div>
                  <PolarityMeter polarity={selected.polarity} compact />
                </div>

                <div style={{ marginTop: 24 }}>
                  <div className="mono-label faint" style={{ marginBottom: 10 }}>CAPABILITIES</div>
                  {selected.capabilities.map((c) => (
                    <div key={c.title} style={{ borderTop: '1px solid var(--line)', paddingBlock: 10 }}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="display" style={{ fontSize: '1.05rem' }}>{c.title}</span>
                        <span className="mono-label faint" style={{ fontSize: '.68rem' }}>{c.tag}</span>
                      </div>
                      <p className="dim" style={{ fontSize: '.76rem', lineHeight: 1.55, marginTop: 3 }}>{c.body}</p>
                    </div>
                  ))}
                </div>

                <Link to={`/team/${selected.slug}`} className="btn btn--solid" style={{ width: '100%', marginTop: 26 }}>
                  OPEN STANDALONE LANDING PAGE <ArrowRight size={15} strokeWidth={1.6} />
                </Link>
                <div className="mono-label faint" style={{ marginTop: 12, textAlign: 'center' }}>
                  SCROLL POSITION ON THIS PAGE IS PRESERVED ON CLOSE
                </div>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  )
}