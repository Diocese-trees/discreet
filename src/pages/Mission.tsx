import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead, Reveal, SectionHead, ArrowLink, MaskLine, Marquee } from '../components/UI'
import { InyoMark } from '../components/Graphics'

const pillars = [
  {
    n: '01',
    label: 'CONTENT & CAREER PHILOSOPHY',
    title: 'STORY IS A\nSTRUCTURE.',
    body: 'Clear writing and deliberate communication connect, persuade, and make an idea memorable through an authentic sense of story. Not decoration. Not performance. A structure that lets a stranger understand what you actually do.',
    notes: ['Hook → Relevance → Value → Evidence → Action', 'Lived story over borrowed vocabulary', 'Clarity is the strategy'],
  },
  {
    n: '02',
    label: 'MISSION',
    title: 'A VOICE THAT\nSOUNDS LIKE YOU.',
    body: 'Give learners and emerging initiatives a human, recognisable voice and practical direction rooted in clarity and execution — without corporate jargon, without borrowed scripts, without waiting for permission.',
    notes: ['Practical direction over general advice', 'Recognisable voice over polished noise', 'Execution as the proof of clarity'],
  },
  {
    n: '03',
    label: 'VISION',
    title: 'BACK TO THE\nESSENTIALS.',
    body: 'Return career building and communication to what actually moves a life: clarity, relevance and ownership. A learner who owns a room does not need to be sold a future.',
    notes: ['Clarity — say the true thing simply', 'Relevance — earn the room’s attention', 'Ownership — sign your own work'],
  },
]

const gates = [
  { g: 'GATE 01', t: 'DISCOVER', d: 'Days 1—7', body: 'Diagnosis, rough research notes, self-pillar audit and an evidence ledger separating observed facts from assumptions.' },
  { g: 'GATE 02', t: 'DEFINE', d: 'Days 8—14', body: 'Positioning, points of difference, Ikigai synthesis and a credible verbal narrative.' },
  { g: 'GATE 03', t: 'DEVELOP', d: 'Days 15—21', body: 'Proof-of-work artifacts, profile rewrites, visual identity alignment and reusable templates.' },
  { g: 'GATE 04', t: 'DEPLOY', d: 'Days 22—30', body: 'Public launch, outreach execution, measurement baselines and a 90-day self-directed roadmap.' },
]

export default function Mission() {
  return (
    <>
      <PageHead
        n="03"
        kicker="THE PILLARS / PHILOSOPHY → PRACTICE"
        title={<>MISSION, VISION<br />& OUR MAJOR GOAL</>}
        lede={
          <>
            The work is simple to describe and hard to do: give people back their own direction. Everything below — the philosophy, the mission, the vision — exists to protect that one outcome.
          </>
        }
        ghost="CLARITY. RELEVANCE. OWNERSHIP."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div style={{ borderTop: '1px solid var(--line)' }}>
            {pillars.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.05}>
                <div className="grid lg:grid-cols-[120px_0.9fr_1.1fr] gap-6 lg:gap-12" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 'clamp(28px,4vw,48px)' }}>
                  <div>
                    <div className="display outline-text" style={{ fontSize: 'clamp(2.6rem,4vw,4rem)', lineHeight: .9 }}>{p.n}</div>
                    <div className="mono-label faint" style={{ marginTop: 8 }}>{p.label}</div>
                  </div>
                  <h2 className="display" style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)', whiteSpace: 'pre-line' }}>{p.title}</h2>
                  <div>
                    <p className="lede" style={{ maxWidth: 560 }}>{p.body}</p>
                    <div className="flex flex-wrap gap-2" style={{ marginTop: 16 }}>
                      {p.notes.map((n) => (
                        <span key={n} className="chip">{n}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ padding: 0 }}>
        <div className="grid lg:grid-cols-2" style={{ background: 'var(--fg)', color: 'var(--bg)', minHeight: 'min(86vh, 780px)' }}>
          <div className="relative overflow-hidden" style={{ padding: 'clamp(28px,5vw,72px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 30 }}>
            <div className="flex items-center justify-between" style={{ opacity: .55 }}>
              <span className="mono-label">THE MAJOR GOAL / 01</span>
              <span className="mono-label">MONUMENT</span>
            </div>
            <div>
              <div className="display" style={{ fontSize: 'clamp(3rem, 7vw, 7rem)', lineHeight: .82 }}>
                PREVENT<br />THE<br />DERAILMENT.
              </div>
            </div>
            <div className="flex items-center justify-between gap-4" style={{ opacity: .55 }}>
              <span className="mono-label">CAREER · SOUL-SEARCHING · LIFE</span>
              <ArrowUpRight size={20} strokeWidth={1.2} />
            </div>
            <div className="absolute" style={{ right: -80, bottom: -90, width: 320, opacity: .1, color: 'var(--bg)' }}>
              <InyoMark className="w-full h-full" />
            </div>
          </div>

          <div style={{ background: '#000', color: '#fff', padding: 'clamp(28px,5vw,72px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 26 }}>
            <span className="mono-label" style={{ color: '#8a8a8a' }}>THE MANDATE, IN ONE BREATH</span>
            <h2 className="display" style={{ fontSize: 'clamp(1.8rem, 2.9vw, 2.9rem)', lineHeight: .98 }}>
              PREVENT STUDENTS AND YOUNG BUILDERS ACROSS SCHOOLS, COLLEGES, ONLINE COMMUNITIES AND LIVE PROJECTS FROM GETTING DERAILED.
            </h2>
            <p className="em-serif" style={{ fontSize: 'clamp(1.2rem,1.7vw,1.5rem)', lineHeight: 1.4, color: '#c4c4c4' }}>
              “DISCREET means doing the unthinkable, impossible, challenging, and shaking trees larger than you ever dreamt of as a kid, just to get an apple.”
            </p>
            <div className="mono-label" style={{ color: '#8a8a8a' }}>— ABDUL HADI LAKHPATWALA / MASTER OF GRAY</div>
            <div className="flex flex-wrap gap-3" style={{ marginTop: 6 }}>
              <Link to="/roadmap" className="btn" style={{ borderColor: 'rgba(255,255,255,.3)', color: '#fff' }}>SET YOUR PATH <ArrowUpRight size={15} strokeWidth={1.6} /></Link>
              <Link to="/team" className="btn" style={{ borderColor: 'rgba(255,255,255,.3)', color: '#fff' }}>THE PEOPLE <ArrowUpRight size={15} strokeWidth={1.6} /></Link>
            </div>
          </div>
        </div>
      </section>

      <Marquee dark items={['CLARITY', 'RELEVANCE', 'OWNERSHIP', <em key="a">no borrowed scripts</em>, 'PROOF OF WORK']} />

      <section className="section">
        <div className="wrap">
          <SectionHead
            index="01"
            label="THE STAGE-GATE METHOD"
            title={<>THIRTY DAYS.<br />FOUR DECISIONS.</>}
            aside="Adapted from Advegen’s 30-day method. The calendar is not the gate. The decision is."
          />

          <div className="grid md:grid-cols-2 xl:grid-cols-4" style={{ borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
            {gates.map((g) => (
              <div key={g.g} style={{ borderRight: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: 'clamp(18px,2.4vw,28px)', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="flex items-center justify-between">
                  <span className="mono-label faint">{g.g}</span>
                  <span className="mono-label faint">{g.d}</span>
                </div>
                <div className="display" style={{ fontSize: 'clamp(1.8rem,2.6vw,2.3rem)' }}>{g.t}</div>
                <p className="dim" style={{ fontSize: '.82rem', lineHeight: 1.6 }}>{g.body}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-[1fr_1fr] gap-8" style={{ marginTop: 26 }}>
            <div style={{ borderLeft: '2px solid var(--fg)', paddingLeft: 18 }}>
              <div className="mono-label faint">STAGE-GATE OPERATING RULE</div>
              <p className="em-serif" style={{ fontSize: 'clamp(1.15rem,1.6vw,1.4rem)', lineHeight: 1.45, marginTop: 8 }}>
                Never advance to the next stage merely because the calendar says so — advance only when the required decision is made, the evidence is documented, and the owner approves the gate.
              </p>
            </div>
            <div>
              <div className="mono-label faint">MEASURED, NOT PERFORMED</div>
              <div className="grid grid-cols-2 gap-4" style={{ marginTop: 10 }}>
                {[
                  ['08+', 'verified partners'],
                  ['70%+', 'incentive alignment'],
                  ['06', 'campuses linked'],
                  ['04', 'arenas live'],
                ].map(([n, l]) => (
                  <div key={l} style={{ borderTop: '1px solid var(--line)', paddingTop: 8 }}>
                    <div className="display" style={{ fontSize: 'clamp(1.8rem,2.8vw,2.5rem)' }}>{n}</div>
                    <div className="mono-label faint">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
            <div>
              <span className="kicker-row">THE THREE-PILLAR TRIAD</span>
              <h2 className="display h2" style={{ marginTop: 16 }}>
                <MaskLine>THE CRAFT.</MaskLine>
                <MaskLine delay={0.06}>THE MARKET.</MaskLine>
                <MaskLine delay={0.12}>THE PEOPLE.</MaskLine>
              </h2>
              <p className="lede" style={{ marginTop: 18, maxWidth: 480 }}>
                Every learner, cohort and ecosystem initiative is evaluated across three connected dimensions — never a generic persona, never a vanity metric.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {[
                ['01', 'THE INITIATIVE / CRAFT', 'Core offerings, demonstrable strengths, constraints and long-term direction.'],
                ['02', 'THE ECOSYSTEM / MARKET', 'Industry dynamics, peer alternatives, hiring expectations and emerging opportunity.'],
                ['03', 'THE PEOPLE / LEARNERS', 'Motivations, decision criteria, barriers to entry and real human behaviour.'],
              ].map(([n, t, b]) => (
                <div key={n} className="grid grid-cols-[44px_1fr] gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 16 }}>
                  <span className="mono-label faint">{n}</span>
                  <div>
                    <div className="display" style={{ fontSize: '1.4rem' }}>{t}</div>
                    <p className="dim" style={{ fontSize: '.82rem', lineHeight: 1.6, marginTop: 4 }}>{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3" style={{ marginTop: 30 }}>
            <ArrowLink to="/partners-brands" solid>See the ecosystem</ArrowLink>
            <ArrowLink to="/projects-impact">The proof</ArrowLink>
          </div>
        </div>
      </section>
    </>
  )
}