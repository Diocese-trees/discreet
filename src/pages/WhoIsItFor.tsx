import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { PageHead, SectionHead, ArrowLink } from '../components/UI'
import { DashFlow } from '../components/Graphics'
import { arenas } from '../data/site'

const ongoingProjects = [
  'Students who will invent',
  'Students who will test ideas',
  'Industry experts studying in classrooms',
  'Corporate leaders currently giving exams in universities',
]

export default function WhoIsItFor() {
  const [open, setOpen] = useState<string | null>('schools')

  return (
    <>
      <PageHead
        title="WHO IS IT FOR"
        lede={
          <>
            Strong ideas do more than fill a page. They create a feeling, start a conversation, and stay with people long after the message ends.{' '}
            <span className="ink" style={{ color: 'var(--fg)' }}>You are the missing variable of this equation.</span>
          </>
        }
        ghost="CAUTIONS."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-20 items-center">
            <div style={{ maxWidth: 460, marginInline: 'auto', width: '100%' }}>
              <DashFlow />
            </div>
            <div>
              <div className="mono-label faint">CAUTIONS</div>
              <div style={{ borderTop: '1px solid var(--line)', marginTop: 14 }}>
                {[
                  'You are tired of collecting advice and ready to make one decision.',
                  'Your arena can be a school, a community space, a park, a library, or a university.',
                  'You are willing to unlearn something old before you learn something new.',
                ].map((t) => (
                  <div key={t} style={{ borderBottom: '1px solid var(--line)', paddingBlock: 18 }}>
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
                <ArrowLink to="/mentors">See who teaches</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <SectionHead
            label="THE MATRIX"
            title={<>ARENAS.<br />ONE METHOD.</>}
            aside="Your arena could be a school, a community space, a park, a library, or a university. Select any block below to expand."
          />

          <div className="grid md:grid-cols-2" style={{ borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
            {arenas.map((a) => {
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
                      <span className="mono-label faint">ARENA</span>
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
                          <div className="mono-label faint">EXPANDED VIEW · MORE FEATURES COMING SOON</div>
                          <ul style={{ marginTop: 8 }}>
                            {a.points.map((p) => (
                              <li key={p} className="flex items-start gap-3" style={{ paddingBlock: 5 }}>
                                <span style={{ width: 4, height: 4, background: 'var(--fg)', marginTop: 8, flex: 'none' }} />
                                <span className="ink" style={{ fontSize: '.7rem', lineHeight: 1.5 }}>{p}</span>
                              </li>
                            ))}
                          </ul>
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

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-20 items-start">
            <div>
              <span className="kicker-row">ON-GOING PROJECTS</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>
                STOP<br /><span className="outline-fg">WATCHING.</span><br />EXECUTE.
              </h2>
              <div
                aria-label="More ongoing projects coming soon"
                style={{
                  marginTop: 28,
                  width: 96,
                  height: 96,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius, 0px)',
                  background: 'var(--surface)',
                }}
              >
                <span className="display" style={{ fontSize: '3rem', lineHeight: 1 }}>?</span>
              </div>
            </div>
            <div>
              <p className="lede" style={{ maxWidth: 520 }}>
                On-going projects of my team bring together learners, builders, and practitioners in real rooms with real deadlines.
              </p>
              <div style={{ borderTop: '1px solid var(--line)', marginTop: 20 }}>
                {ongoingProjects.map((item) => (
                  <div key={item} style={{ borderBottom: '1px solid var(--line)', paddingBlock: 16 }}>
                    <span className="ink" style={{ fontSize: '.86rem' }}>{item}</span>
                  </div>
                ))}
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
