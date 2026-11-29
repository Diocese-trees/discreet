import { useMemo, useState } from 'react'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead, SectionHead, ArrowLink, Reveal, Marquee } from '../components/UI'
import { DashFlow } from '../components/Graphics'
import { arenas } from '../data/site'

const campuses = ['FUUAST', 'IBA KARACHI', 'IQRA UNIVERSITY', 'SMIU', 'NED UNIVERSITY', 'HAMDARD']

export default function WhoIsItFor() {
  const [filter, setFilter] = useState('ALL')
  const [open, setOpen] = useState<string | null>('schools')

  const visible = useMemo(() => (filter === 'ALL' ? arenas : arenas.filter((a) => a.title.toUpperCase().includes(filter))), [filter])

  return (
    <>
      <PageHead
        n="04"
        kicker="WHO? → YOU → ? / THE FOUR ARENAS"
        title={<>WHO IS<br />IT FOR</>}
        lede={
          <>
            Strong ideas do more than fill a page. They create a feeling, start a conversation, and stay with people long after the message ends. <span className="ink" style={{ color: 'var(--fg)' }}>You are the missing variable of this equation.</span>
          </>
        }
        ghost="NOT FOR EVERYONE. FOR THE ONE WHO MOVES."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-20 items-center">
            <div style={{ maxWidth: 460, marginInline: 'auto', width: '100%' }}>
              <DashFlow />
            </div>
            <div>
              <div className="mono-label faint">THE ADMISSION TEST / THREE LINES</div>
              <div style={{ borderTop: '1px solid var(--line)', marginTop: 14 }}>
                {[
                  ['01', 'You are tired of collecting advice and ready to make one decision.'],
                  ['02', 'You can meet in a library, a park or a live online room — not a mall.'],
                  ['03', 'You are willing to unlearn something old before you learn something new.'],
                ].map(([n, t]) => (
                  <div key={n} className="grid grid-cols-[46px_1fr] gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 18 }}>
                    <span className="mono-label faint">{n}</span>
                    <p className="em-serif" style={{ fontSize: 'clamp(1.15rem,1.7vw,1.5rem)', lineHeight: 1.35 }}>{t}</p>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-4" style={{ marginTop: 24 }}>
                {[
                  ['SCHOOL', 'Direction before the myth'],
                  ['CAMPUS', 'Linkage & portfolio'],
                  ['ONLINE', 'Nationwide rooms'],
                ].map(([a, b]) => (
                  <div key={a}>
                    <div className="display" style={{ fontSize: '1.5rem' }}>{a}</div>
                    <div className="mono-label faint" style={{ marginTop: 4 }}>{b}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3" style={{ marginTop: 26 }}>
                <ArrowLink to="/roadmap" solid>Calibrate yourself</ArrowLink>
                <ArrowLink to="/team">See who teaches</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <SectionHead
            index="01"
            label="THE MATRIX"
            title={<>FOUR ARENAS.<br />ONE METHOD.</>}
            aside="Filter the matrix, then open an arena to see what actually happens inside it."
          />

          <div className="flex flex-wrap gap-2" style={{ marginBottom: 18 }}>
            {['ALL', 'SCHOOLS', 'COLLEGES', 'ONLINE', 'PROJECTS'].map((f) => (
              <button key={f} className="chip" data-active={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
            <span className="mono-label faint" style={{ marginLeft: 'auto', alignSelf: 'center' }}>{visible.length} / 4 ARENAS</span>
          </div>

          <div className="grid md:grid-cols-2" style={{ borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
            {visible.map((a) => {
              const isOpen = open === a.key
              return (
                <div key={a.key} style={{ borderRight: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
                  <button
                    onClick={() => setOpen(isOpen ? null : a.key)}
                    className="text-left w-full h-full"
                    style={{ padding: 'clamp(20px,2.6vw,32px)', display: 'flex', flexDirection: 'column', gap: 14 }}
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center justify-between">
                      <span className="mono-label faint">{a.n} / ARENA</span>
                      <span className="icon-btn" style={{ pointerEvents: 'none' }}>
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </div>
                    <div>
                      <h3 className="display" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.7rem)', lineHeight: .95 }}>{a.title}</h3>
                      <div className="ink dim" style={{ fontSize: '.66rem', letterSpacing: '.1em', textTransform: 'uppercase', marginTop: 6 }}>{a.line}</div>
                    </div>
                    <p className="dim" style={{ fontSize: '.85rem', lineHeight: 1.6, maxWidth: 420 }}>{a.body}</p>

                    <div style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr', transition: 'grid-template-rows .45s cubic-bezier(.22,1,.36,1)' }}>
                      <div style={{ overflow: 'hidden' }}>
                        <div style={{ borderTop: '1px solid var(--line)', marginTop: 4, paddingTop: 12 }}>
                          <div className="mono-label faint">WHAT HAPPENS INSIDE</div>
                          <ul style={{ marginTop: 8 }}>
                            {a.points.map((p) => (
                              <li key={p} className="flex items-start gap-3" style={{ paddingBlock: 5 }}>
                                <span style={{ width: 4, height: 4, background: 'var(--fg)', marginTop: 8, flex: 'none' }} />
                                <span className="ink" style={{ fontSize: '.7rem', lineHeight: 1.5 }}>{p}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex items-center justify-between gap-3" style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--line)' }}>
                            <span className="mono-label faint">VENUE — LIBRARY / PARK / ONLINE</span>
                            <Link to="/roadmap" className="mono-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                              ROADMAP <ArrowUpRight size={11} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <Marquee dark items={campuses} />

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-20">
            <div>
              <span className="kicker-row">THE FOURTH ARENA</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>
                STOP<br /><span className="outline-fg">WATCHING.</span><br />EXECUTE.
              </h2>
            </div>
            <div>
              <p className="lede" style={{ maxWidth: 520 }}>
                In ongoing projects, a learner does not sit in the audience. They hold a real deliverable with a real deadline beside a real mentor — live hackshops, startup builds, volunteer leadership, event operations and working prototypes.
              </p>
              <div style={{ borderTop: '1px solid var(--line)', marginTop: 20 }}>
                {[
                  ['01', 'Hackshop 1.0 — Brand Inspo Board', 'LIVE / BRAND'],
                  ['02', 'CEGA × Alibaba Cloud prototype sprint', 'LIVE / BUILD'],
                  ['03', 'Nexora Esports — 30+ volunteers, 8 venues', 'LIVE / OPS'],
                  ['04', 'Freelancers Baithak 2.0 on-stage dialogue', 'LIVE / STAGE'],
                ].map(([n, t, tag]) => (
                  <div key={n} className="grid grid-cols-[40px_1fr_auto] gap-3 items-baseline" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 14 }}>
                    <span className="mono-label faint">{n}</span>
                    <span className="ink" style={{ fontSize: '.76rem' }}>{t}</span>
                    <span className="mono-label faint">{tag}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3" style={{ marginTop: 22 }}>
                <ArrowLink to="/projects-impact" solid>The field archive</ArrowLink>
                <ArrowLink to="/roadmap">Build your plan</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center', background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="mx-auto" style={{ maxWidth: 700 }}>
            <div className="mono-label faint">THE MISSING VARIABLE</div>
            <h2 className="display" style={{ fontSize: 'clamp(2.4rem, 5.6vw, 5rem)', marginTop: 12, lineHeight: .88 }}>
              WHO? <span className="em-serif" style={{ textTransform: 'none' }}>→</span> <span className="outline-fg">YOU</span> <span className="em-serif" style={{ textTransform: 'none' }}>→</span> ?
            </h2>
            <p className="lede" style={{ marginTop: 16, marginInline: 'auto', maxWidth: 520 }}>
              The programme is already planned, curated and built. It just needs you to choose an arena and show up.
            </p>
            <div className="flex flex-wrap justify-center gap-3" style={{ marginTop: 24 }}>
              <ArrowLink to="/roadmap" solid>Generate your roadmap</ArrowLink>
              <ArrowLink to="/partners-brands">Bring your ecosystem</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}