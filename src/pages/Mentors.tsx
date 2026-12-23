import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHead, SectionHead, ArrowLink, Reveal, MaskLine } from '../components/UI'
import { mentorsRoster, vacatedSeats } from '../data/mentors'
import { ExternalLink, Dices } from 'lucide-react'

const code = [
  {
    n: '01',
    title: 'PROOF BEFORE A PEDIGREE',
    body: 'A mentor is invited for a body of work a learner can inspect, not a title a slide can claim. The room checks the evidence before it checks the résumé.',
  },
  {
    n: '02',
    title: 'SIT IN THE SAME ROWS',
    body: 'Mentors teach from inside the cohort, not from a stage above it. They take the worksheet, run the sprint and show the unfinished draft that got rejected first.',
  },
  {
    n: '03',
    title: 'LEAVE AN ARTIFACT, NOT AN IMPRESSION',
    body: 'Every session must end with something a learner can keep: a rewritten profile, a working workflow, a dated plan. Applause is not a deliverable.',
  },
]

export default function Mentors() {
  const [shuffled, setShuffled] = useState(mentorsRoster)
  function rollDice() {
    const next = [...shuffled]
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[next[i], next[j]] = [next[j], next[i]]
    }
    setShuffled(next)
  }
  return (
    <>
      <PageHead
        n="09"
        kicker="THE MENTORS COUNCIL / PRACTITIONERS · NOT PROFESSORS"
        title={<>THE MENTORS<br />COUNCIL</>}
        lede={
          <>
            Eight working practitioners who lend one hour and one honest sentence at a time. They do not perform expertise, they open the spreadsheet, the portfolio and the plan that actually got them here.
          </>
        }
        ghost="A MENTOR IS A PRACTICE YOU CAN COPY, NOT A PERSONALITY YOU ADMIRE."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
            <div>
              <span className="kicker-row">THE MENTORS' CODE</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.2rem,4.4vw,4.2rem)', marginTop: 16 }}>
                <MaskLine>NO STAGE.</MaskLine>
                <MaskLine delay={0.06}>NO SCRIPT.</MaskLine>
                <MaskLine delay={0.12}><span className="outline-fg">NO FLUFF.</span></MaskLine>
              </h2>
              <p className="lede" style={{ marginTop: 18, maxWidth: 460 }}>
                The council is not an advisory board that meets on paper. Each mentor is attached to a live module, a room and a deliverable, and each one is accountable for what leaves the table.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {code.map((c, i) => (
                <Reveal key={c.n} delay={i * 0.05}>
                  <div className="grid grid-cols-[44px_1fr] gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 18 }}>
                    <span className="mono-label faint">{c.n}</span>
                    <div>
                      <div className="display" style={{ fontSize: 'clamp(1.2rem,1.6vw,1.5rem)' }}>{c.title}</div>
                      <p className="dim" style={{ fontSize: '.84rem', lineHeight: 1.65, marginTop: 5 }}>{c.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4" style={{ marginBottom: 16 }}>
            <SectionHead
              index="01"
              label="THE COUNCIL"
              title="THE TABLE."
              aside="Practitioners who lend an honest line."
            />
            <button type="button" className="btn btn--sm" onClick={rollDice} aria-label="Shuffle mentors order">
              <Dices size={15} strokeWidth={1.6} /> ROLL DICE
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {shuffled.map((m, i) => (
              <Reveal key={m.id} delay={(i % 3) * 0.05}>
                <article
                  className="hall-card"
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 24, border: '1px solid var(--line)', background: 'var(--bg)', height: '100%' }}
                >
                  <div>
                    <div className="aspect-square w-full flex items-center justify-center" style={{ border: '1px solid var(--line)', background: 'var(--surface)', marginBottom: 16 }}>
                      <span className="display" style={{ fontSize: '3.2rem', letterSpacing: '0.06em', opacity: 0.7 }}>{m.initials}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="mono-label faint">M{String(i + 1).padStart(2, '0')}</span>
                      <span className="mono-label faint">{m.domain}</span>
                    </div>
                    <h3 className="display" style={{ fontSize: '1.75rem', marginTop: 10 }}>{m.name}</h3>
                    <div className="mono-label" style={{ opacity: 0.72, marginTop: 4 }}>{m.role}</div>
                    <blockquote style={{ margin: '14px 0 0', paddingLeft: 12, borderLeft: '1px solid var(--line)' }}>
                      <p className="em-serif" style={{ fontSize: '0.96rem', lineHeight: 1.45, margin: 0 }}>“{m.heroQuote}”</p>
                      <footer className="mono-label faint" style={{ marginTop: 6 }}>- {m.heroQuoteAuthor}</footer>
                    </blockquote>
                  </div>
                  <div className="flex items-center justify-between gap-2" style={{ borderTop: '1px solid var(--line)', paddingTop: 14, marginTop: 18 }}>
                    <span className="mono-label faint">ACTIVE</span>
                    <a
                      href={m.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--sm"
                      aria-label={`${m.name} on LinkedIn`}
                    >
                      LINKEDIN <ExternalLink size={12} strokeWidth={1.6} />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Merged Vacated / Uncommitted Seats */}
          <div style={{ marginTop: 48, borderTop: '1px solid var(--line)', paddingTop: 28 }}>
            <div className="mono-label faint" style={{ marginBottom: 14 }}>
              VACATED SEATS / {vacatedSeats.length} (?) · RESERVED AS A REMINDER FOR COMMITMENT NOT MET
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {vacatedSeats.map((s, i) => (
                <article
                  key={s.id}
                  style={{ border: '1px solid var(--line)', background: 'var(--bg)', padding: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <span className="display hero-emblem" style={{ fontSize: '2.4rem', opacity: 0.75 }}>{s.plate}</span>
                  <span className="mono-label faint">V0{i + 1} · UNCOMMITTED</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 'clamp(36px, 5vw, 56px)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="grid md:grid-cols-2 gap-8" style={{ border: '1px solid var(--line)', padding: 'clamp(20px, 3vw, 32px)', borderRadius: 0 }}>
            <div>
              <div className="mono-label faint">COUNCIL POLICY</div>
              <p className="dim" style={{ fontSize: '.86rem', lineHeight: 1.65, marginTop: 10, maxWidth: '62ch' }}>
                This council operates on a voluntary, practitioner-led commitment standard. Mentors are accountable for real deliverables, disclose conflicts of interest, and vacate seats transparently if they can no longer commit.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
              <div className="mono-label faint">EXTRA INFO &amp; ARCHIVE</div>
              <div className="flex flex-wrap gap-x-5 gap-y-2" style={{ fontSize: '.82rem' }}>
                <span className="mono-label">ACTIVE: {mentorsRoster.length}</span>
                <span className="mono-label faint">VACATED SEATS: {vacatedSeats.length} (?)</span>
                <span className="mono-label faint">UPDATED: 2026-12-23</span>
              </div>
              <div className="flex flex-wrap gap-4" style={{ marginTop: 4 }}>
                <Link to="/mentors/uncommitted" className="mono-label hover-line">[ UNCOMMITTED SEATS (?) ]</Link>
                <a href="https://github.com/Diocese-trees/discreet/blob/main/docs/HEROES_BREAKDOWN.md" target="_blank" rel="noopener noreferrer" className="mono-label hover-line">[ HEROES_BREAKDOWN.MD ]</a>
                <a href="https://github.com/Diocese-trees/discreet/blob/main/docs/OMISSIONS_POLICY.md" target="_blank" rel="noopener noreferrer" className="mono-label hover-line">[ OMISSIONS_POLICY.MD ]</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">
            <div>
              <span className="kicker-row">HOW A MENTOR ENTERS THE ROOM</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>THREE DOORS.<br />ONE STANDARD.</h2>
              <p className="lede" style={{ marginTop: 16, maxWidth: 460 }}>
                We do not recruit by follower count. The path in is short, but it is not easy, and it protects the learner from being sold to.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {[
                ['01', 'REFERRAL BY WORK', 'A current mentor or master vouches with an example of the practitioner’s output, a live project, a shipped artifact, a room they held without a script.'],
                ['02', 'ONE HOUR, OBSERVED', 'The candidate runs a mock session with two learners present. We watch for clarity, restraint and whether the hour ends with something usable.'],
                ['03', 'A DATED COMMITMENT', 'Every mentor names the module they own and the month they will deliver it. No honorary seats, no logos without labour.'],
              ].map(([n, t, b]) => (
                <Reveal key={n}>
                  <div className="grid grid-cols-[44px_1fr] gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 18 }}>
                    <span className="mono-label faint">{n}</span>
                    <div>
                      <div className="display" style={{ fontSize: '1.3rem' }}>{t}</div>
                      <p className="dim" style={{ fontSize: '.82rem', lineHeight: 1.6, marginTop: 4 }}>{b}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3" style={{ marginTop: 30 }}>
            <ArrowLink to="/master-of-yin" solid>The masters' chambers</ArrowLink>
            <ArrowLink to="/roadmap">Get matched to a mentor</ArrowLink>
            <ArrowLink to="/master-of-yang">Master of Yang</ArrowLink>
          </div>
        </div>
      </section>
    </>
  )
}