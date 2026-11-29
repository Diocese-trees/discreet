import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageHead, SectionHead, ArrowLink, Reveal, MaskLine, Marquee } from '../components/UI'
import { mentors } from '../data/team'

const code = [
  {
    n: '01',
    title: 'PROOF BEFORE A PEDIGREE',
    body: 'A mentor is invited for a body of work a learner can inspect — not a title a slide can claim. The room checks the evidence before it checks the résumé.',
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
  return (
    <>
      <PageHead
        n="08"
        kicker="THE MENTORS COUNCIL / PRACTITIONERS · NOT PROFESSORS"
        title={<>THE MENTORS<br />COUNCIL</>}
        lede={
          <>
            Eight working practitioners who lend one hour and one honest sentence at a time. They do not perform expertise — they open the spreadsheet, the portfolio and the plan that actually got them here.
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
                The council is not an advisory board that meets on paper. Each mentor is attached to a live module, a room and a deliverable — and each one is accountable for what leaves the table.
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
          <SectionHead
            index="01"
            label="THE EIGHT"
            title={<>WHO SITS<br />AT THE TABLE.</>}
            aside="Leadership, diagnostics, brand, AI, enterprise, ecosystem and vision. Eight specialists, one operating standard."
          />

          <div className="grid md:grid-cols-2" style={{ borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
            {mentors.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 2) * 0.05}>
                <article className="member-card" style={{ minHeight: 320 }}>
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="mono-label faint">M—0{i + 1}</span>
                      <span className="polarity-badge dim">{m.polarityLabel}</span>
                    </div>
                    <h3 className="mc-name" style={{ marginTop: 14 }}>{m.name}</h3>
                    <div className="mc-role">{m.role}</div>
                    <div className="ink dim" style={{ fontSize: '.66rem', marginTop: 8, letterSpacing: '.06em' }}>{m.domain}</div>
                    <p className="em-serif" style={{ fontSize: '1.22rem', lineHeight: 1.35, marginTop: 16 }}>“{m.quote}”</p>
                    <div className="mono-label faint" style={{ marginTop: 6 }}>{m.quoteSource}</div>
                  </div>
                  <div className="mc-foot">
                    <span className="mono-label faint">{m.council}</span>
                    <Link to={`/team/${m.slug}`} className="mono-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      DOSSIER <ArrowUpRight size={13} strokeWidth={1.5} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 0 }}>
        <Marquee
          items={[
            'LEADERSHIP', 'DIAGNOSTICS', 'IKIGAI', 'BRAND STRATEGY', 'AGENTIC AI', 'LEAN CANVAS', 'ECOSYSTEM', 'COMMUNITY VISION',
          ]}
        />
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">
            <div>
              <span className="kicker-row">HOW A MENTOR ENTERS THE ROOM</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>THREE DOORS.<br />ONE STANDARD.</h2>
              <p className="lede" style={{ marginTop: 16, maxWidth: 460 }}>
                We do not recruit by follower count. The path in is short, but it is not easy — and it protects the learner from being sold to.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {[
                ['01', 'REFERRAL BY WORK', 'A current mentor or master vouches with an example of the practitioner’s output — a live project, a shipped artifact, a room they held without a script.'],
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
            <ArrowLink to="/team?filter=MENTORS" solid>The full collective</ArrowLink>
            <ArrowLink to="/roadmap">Get matched to a mentor</ArrowLink>
            <ArrowLink to="/master-of-yang">Master of Yang</ArrowLink>
          </div>
        </div>
      </section>
    </>
  )
}