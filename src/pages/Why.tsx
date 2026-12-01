import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Minus } from 'lucide-react'
import { PageHead, Reveal, SectionHead, ArrowLink, MaskLine } from '../components/UI'
import { modules } from '../data/site'

const prerequisites = {
  storage: {
    n: '01',
    yin: true,
    title: 'STORAGE',
    sub: 'INTERNAL CAPACITY — YIN',
    body: 'Your ability to process, evaluate and critically think about any talking point delivered by yourself, a teacher or a mentor.',
    bullets: ['Inherited academic conditioning', 'Social-media noise and borrowed ambition', 'Other people’s definitions of success'],
    outcome: 'Restores raw critical thinking, independent evaluation and personal judgement.',
  },
  library: {
    n: '02',
    yin: false,
    title: 'BASIC LIBRARY & ADD-ONS',
    sub: 'EXECUTION STACK — YANG',
    body: 'Just like DirectX for games or core software libraries: master the foundational tools and workflows that let you build and add immediate value.',
    bullets: ['Core execution software', 'Agentic AI workflows', 'Clear writing and research tools'],
    outcome: 'Equips the learner with modern operational leverage before chasing titles.',
  },
}

export default function Why() {
  const [active, setActive] = useState<'storage' | 'library'>('storage')
  const p = prerequisites[active]

  return (
    <>
      <PageHead
        n="02"
        kicker="THE UNLEARN DOCTRINE / EST. 12 NOV 2026"
        title={<>WHY IS<br />D I S C R E E T</>}
        lede={
          <>
            Because the missing step in every career programme is subtraction. Before a learner collects another certificate, another framework, another borrowed script — something old has to come out.
          </>
        }
        ghost="ADD LESS. SUBTRACT MORE."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16">
            <Reveal>
              <div className="display" style={{ fontSize: 'clamp(2.2rem, 5vw, 4.6rem)', lineHeight: .92 }}>
                <MaskLine>YOUR LIFE DOESN’T CHANGE</MaskLine>
                <MaskLine delay={0.06}>WHEN YOU LEARN</MaskLine>
                <MaskLine delay={0.12}>SOMETHING <span className="em-serif" style={{ textTransform: 'none' }}>new</span>.</MaskLine>
                <MaskLine delay={0.18}>IT CHANGES WHEN</MaskLine>
                <MaskLine delay={0.24}>YOU <span className="outline-fg">UNLEARN</span></MaskLine>
                <MaskLine delay={0.3}>SOMETHING <span className="em-serif" style={{ textTransform: 'none' }}>old</span>.</MaskLine>
              </div>
            </Reveal>

            <div className="space-y-6" style={{ alignSelf: 'end' }}>
              <Reveal delay={0.15}>
                <p className="lede">
                  The new information lands on top of existing beliefs. If the old belief is wrong, the new information gets rejected. Unlearning is the prerequisite that nobody teaches.
                </p>
              </Reveal>
              <Reveal delay={0.22}>
                <div style={{ borderTop: '1px solid var(--line)' }}>
                  {[
                    ['01', 'A belief you inherited at seventeen is still making decisions at twenty-five.'],
                    ['02', 'Advice is cheap because it asks nothing of the listener.'],
                    ['03', 'A certificate proves attendance. A shipped artifact proves judgment.'],
                  ].map(([n, t]) => (
                    <div key={n} className="grid grid-cols-[40px_1fr] gap-3" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 14 }}>
                      <span className="mono-label faint">{n}</span>
                      <span className="ink" style={{ fontSize: '.78rem', lineHeight: 1.6 }}>{t}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="flex flex-wrap gap-3">
                  <ArrowLink to="/roadmap" solid>Run the unlearn check</ArrowLink>
                  <ArrowLink to="/mission-vision-goal">The mandate</ArrowLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <SectionHead
            index="01"
            label="THE TWO PREREQUISITES"
            title={<>BEFORE ANY<br />SPECIALISATION.</>}
            aside="Select a prerequisite to inspect it. Both must be installed before technical or career specialization can compound."
          />

          <div className="grid lg:grid-cols-2 gap-0" style={{ border: '1px solid var(--line)' }}>
            {(['storage', 'library'] as const).map((key) => {
              const item = prerequisites[key]
              const isActive = active === key
              return (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className="text-left relative overflow-hidden"
                  style={{
                    padding: 'clamp(24px, 3.4vw, 44px)',
                    borderRight: key === 'storage' ? '1px solid var(--line)' : 0,
                    background: isActive ? 'var(--fg)' : 'transparent',
                    color: isActive ? 'var(--bg)' : 'var(--fg)',
                    transition: 'background .35s var(--ease-polarity), color .35s var(--ease-polarity)',
                  }}
                  aria-pressed={isActive}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="mono-label" style={{ opacity: .55 }}>{item.sub}</span>
                    <span className="mono-label" style={{ opacity: .55 }}>{item.n} / 02</span>
                  </div>
                  <div className="display" style={{ fontSize: 'clamp(2.4rem, 4vw, 3.8rem)', marginTop: 22, lineHeight: .92 }}>{item.title}</div>
                  <p style={{ fontSize: '.9rem', lineHeight: 1.6, marginTop: 14, opacity: .72, maxWidth: 420 }}>{item.body}</p>
                  <div className="flex items-center gap-2 mono-label" style={{ marginTop: 22, opacity: isActive ? .9 : .45 }}>
                    {isActive ? <Check size={12} /> : <Minus size={12} />} {isActive ? 'INSPECTING' : 'SELECT TO INSPECT'}
                  </div>
                </button>
              )
            })}
          </div>

          <div style={{ border: '1px solid var(--line)', borderTop: 0, padding: 'clamp(22px,3vw,36px)', minHeight: 210 }}>
            <div className="grid lg:grid-cols-[0.7fr_1fr] gap-8">
              <div>
                <div className="mono-label faint">WHAT GETS REMOVED / INSTALLED</div>
                <ul style={{ marginTop: 14 }}>
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3" style={{ paddingBlock: 9, borderBottom: '1px solid var(--line)' }}>
                      <span style={{ width: 5, height: 5, background: 'var(--fg)', marginTop: 9, flex: 'none' }} />
                      <span className="ink" style={{ fontSize: '.76rem', lineHeight: 1.5 }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mono-label faint">PRACTICAL OUTCOME</div>
                <p className="em-serif" style={{ fontSize: 'clamp(1.3rem, 2vw, 1.8rem)', lineHeight: 1.35, marginTop: 10, maxWidth: 520 }}>{p.outcome}</p>
                <div className="mono-label faint" style={{ marginTop: 18 }}>PROTOCOL / {p.n} — {p.yin ? 'YIN' : 'YANG'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 'clamp(56px, 8vw, 110px)' }}>
        <div className="wrap">
          <div className="display" style={{ fontSize: 'clamp(3.4rem, 11vw, 11rem)', lineHeight: .82, textAlign: 'center' }}>
            <MaskLine>UNLEARN.</MaskLine>
            <MaskLine delay={0.08}><span className="outline-fg">UNLEARN.</span></MaskLine>
            <MaskLine delay={0.16}>UNLEARN.</MaskLine>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#000', color: '#fff', '--bg': '#000', '--fg': '#fff', '--muted': '#9e9e9e', '--dim': '#8a8a8a', '--line': 'rgba(255,255,255,.18)', '--surface': '#0a0a0a' } as CSSProperties}>
        <div className="wrap">
          <SectionHead
            index="02"
            label="THE VENUE MANIFESTO"
            title={<>WHERE WE<br />MEET. WHERE<br />WE DON’T.</>}
            aside="The room is part of the method. A mall produces consumption. A lecture hall produces attendance. A library table produces work."
          />

          <div style={{ borderTop: '1px solid rgba(255,255,255,.2)' }}>
            {[
              ['01', 'Public Libraries', 'Quiet focus, deep reading, rough notes and 1-to-1 self-pillar diagnostics.'],
              ['02', 'Open Parks', 'Unscripted open-air peer circles, Ikigai reflections and candid chai dialogues.'],
              ['03', 'Live Online Rooms', 'Agentic AI hackshops, live LinkedIn teardowns and nationwide cohort sprints.'],
            ].map(([n, t, b]) => (
              <div key={n} className="grid lg:grid-cols-[80px_1.1fr_0.9fr_auto] gap-4 lg:gap-8 items-baseline" style={{ borderBottom: '1px solid rgba(255,255,255,.2)', paddingBlock: 'clamp(18px,2.4vw,26px)' }}>
                <span className="mono-label" style={{ color: '#8a8a8a' }}>{n} / APPROVED</span>
                <h3 className="display" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)' }}>{t}</h3>
                <p className="ink" style={{ fontSize: '.74rem', lineHeight: 1.6, color: '#9e9e9e' }}>{b}</p>
                <ArrowUpRight size={18} strokeWidth={1.2} style={{ opacity: .6 }} />
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8" style={{ marginTop: 34 }}>
            <div>
              <div className="mono-label" style={{ color: '#8a8a8a' }}>EXPLICITLY REFUSED</div>
              <div className="display" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.6rem)', marginTop: 12, lineHeight: 1.02 }}>
                <div style={{ textDecoration: 'line-through', textDecorationThickness: 1, opacity: .45 }}>SHOPPING MALLS</div>
                <div style={{ textDecoration: 'line-through', textDecorationThickness: 1, opacity: .45 }}>INCUBATION THEATRE</div>
                <div style={{ textDecoration: 'line-through', textDecorationThickness: 1, opacity: .45 }}>RIGID LECTURE HALLS</div>
              </div>
            </div>
            <div style={{ borderLeft: '1px solid rgba(255,255,255,.2)', paddingLeft: 'clamp(20px,3vw,40px)' }}>
              <p className="em-serif" style={{ fontSize: 'clamp(1.35rem, 2.1vw, 1.9rem)', lineHeight: 1.35, color: '#e6e6e6' }}>
                “I am not here to entertain malls. I am not here to entertain meetings in an incubation center. I am not here to entertain meetings in any university. You will either join me at the place that is nearby you, or you will give me ideas for a place where we can all gather, learn, laugh, and decide what to do next.”
              </p>
              <div className="mono-label" style={{ color: '#8a8a8a', marginTop: 16 }}>— ABDUL HADI LAKHPATWALA / NOTICE TO THE COMMUNITY, 12 NOV 2026</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            index="03"
            label="THE COHORT ARCHITECTURE"
            title={<>ONE AND DONE.<br />YET TIMELESS.</>}
            aside="Every cycle is finite, deliberate and non-repetitive. Four tracks, four gates, no recycled filler."
          />

          <div className="grid md:grid-cols-2" style={{ borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
            {modules.slice(0, 4).map((m) => (
              <div key={m.code} style={{ borderRight: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: 'clamp(20px,2.6vw,32px)' }}>
                <div className="flex items-center justify-between gap-3">
                  <span className="mono-label faint">{m.code}</span>
                  <span className="mono-label faint">{m.format}</span>
                </div>
                <h3 className="display" style={{ fontSize: 'clamp(1.6rem, 2.4vw, 2.1rem)', marginTop: 14 }}>{m.title}</h3>
                <div className="flex items-center justify-between gap-4" style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--line)' }}>
                  <span className="ink dim" style={{ fontSize: '.68rem' }}>LEAD — {m.lead}</span>
                  <span className="ink faint" style={{ fontSize: '.58rem', textAlign: 'right' }}>{m.output}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4" style={{ marginTop: 24 }}>
            <p className="ink dim" style={{ fontSize: '.74rem' }}>Those who cannot join are allowed to rejoin whenever convenient.</p>
            <Link to="/mission-vision-goal" className="btn btn--sm">THE MANDATE <ArrowUpRight size={14} strokeWidth={1.5} /></Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center', background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="mx-auto" style={{ maxWidth: 620 }}>
            <div className="mono-label faint">THE FIRST MOVE</div>
            <h2 className="display" style={{ fontSize: 'clamp(2.2rem,4.6vw,3.9rem)', marginTop: 12 }}>STOP ADDING.<br />START SUBTRACTING.</h2>
            <p className="lede" style={{ marginTop: 14 }}>Take the four-step unlearn check and generate the direction that follows.</p>
            <div className="flex flex-wrap justify-center gap-3" style={{ marginTop: 22 }}>
              <ArrowLink to="/roadmap" solid>Open the engine</ArrowLink>
              <ArrowLink to="/who-is-it-for">Find your arena</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}