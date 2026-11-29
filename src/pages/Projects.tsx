import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageHead, SectionHead, ArrowLink, Reveal, MaskLine, Plate, NumStrip, Marquee } from '../components/UI'
import { projects, metrics } from '../data/site'

const lessons = [
  {
    n: '01',
    title: 'A ROOM BEATS A FEED',
    body: 'Every project that moved a learner started in a physical room or a live hour. Broadcast reach was never the outcome — attendance then ownership was.',
  },
  {
    n: '02',
    title: 'VOLUNTEERS NEED DATES, NOT PRAISE',
    body: 'Thirty volunteers delivered eight live venues because every role had a name, a time and a handover. Gratitude is a by-product, not a plan.',
  },
  {
    n: '03',
    title: 'THE ARCHIVE IS THE ARGUMENT',
    body: 'We document every session as it happens. When we claim impact, the frame, the date and the person are already on file — no reconstruction required.',
  },
]

const ledger = [
  { label: 'LIVE VENUES OPERATED', value: '08' },
  { label: 'VOLUNTEERS ON GROUND', value: '30+' },
  { label: 'BUILDERS REACHED · CLOUD', value: '500+' },
  { label: 'CAMPUSES LINKED', value: '06' },
]

export default function Projects() {
  return (
    <>
      <PageHead
        n="10"
        kicker="THE FIELD RECORD / PROOF OVER PROMISES"
        title={<>PROJECTS<br />&amp; IMPACT</>}
        lede={
          <>
            Seven field operations — stages, campuses, tournaments, expos and hackshops — executed by learners who refused to wait for permission. This is not a portfolio of intentions. It is a ledger of rooms that actually happened.
          </>
        }
        ghost="IF IT WAS NOT DOCUMENTED, IT WAS NOT DONE."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <NumStrip items={metrics} />
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16" style={{ marginTop: 'clamp(40px,6vw,80px)' }}>
            <div>
              <span className="kicker-row">THE LEDGER</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.2rem,4.4vw,4.2rem)', marginTop: 16 }}>
                <MaskLine>NO SLIDES.</MaskLine>
                <MaskLine delay={0.06}><span className="outline-fg">JUST FLOORS.</span></MaskLine>
              </h2>
              <p className="lede" style={{ marginTop: 18, maxWidth: 440 }}>
                Each entry below was run with named owners, a dated room and a documented output. Some were ours to lead; some were ours to support. All of them were ours to learn from.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px" style={{ background: 'var(--line)', border: '1px solid var(--line)' }}>
              {ledger.map((l) => (
                <div key={l.label} style={{ background: 'var(--bg)', padding: 'clamp(18px,2.4vw,30px)' }}>
                  <div className="stat-n">{l.value}</div>
                  <div className="mono-label faint" style={{ marginTop: 10 }}>{l.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <SectionHead
            index="01"
            label="THE FIELD RECORD"
            title={<>SEVEN OPERATIONS.<br />ZERO THEATRE.</>}
            aside="Stages, sports, cloud, expos, founders, freelancers and prototypes. The through-line is execution, not audience size."
          />

          <div style={{ borderTop: '1px solid var(--line)' }}>
            {projects.map((p, i) => (
              <Reveal key={p.n} delay={0.03}>
                <article className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6 lg:gap-12 items-center" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 'clamp(24px,3.6vw,44px)' }}>
                  <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                    <Plate src={p.image} tint={p.tint} alt={p.title} ratio="16 / 10" caption={`FIELD FRAME ${p.n}`} meta={p.year} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="mono-label faint">P—{p.n}</span>
                      <span className="mono-label faint">{p.year}</span>
                    </div>
                    <span className="kicker-row" style={{ marginTop: 14, fontSize: '.58rem' }}>{p.tag}</span>
                    <h3 className="display" style={{ fontSize: 'clamp(2rem,3.6vw,3.3rem)', marginTop: 12, lineHeight: .92 }}>{p.title}</h3>
                    <p className="dim" style={{ fontSize: '.9rem', lineHeight: 1.65, marginTop: 12, maxWidth: 520 }}>{p.body}</p>
                    <div className="mono-label faint" style={{ marginTop: 16 }}>DOCUMENTED IN THE DISCREET FIELD ARCHIVE</div>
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
            'TEDX LYARI', 'AWSCD KARACHI', 'NEXORA ESPORTS', 'GITECH 2026', 'IBA CEDIR', 'FREELANCERS BAITHAK', 'CEGA × ALIBABA CLOUD',
          ]}
        />
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16">
            <div>
              <span className="kicker-row">WHAT THE FIELD TAUGHT US</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>IMPACT IS<br />WHAT REMAINS.</h2>
              <p className="lede" style={{ marginTop: 16, maxWidth: 440 }}>
                Impact is not the applause inside the room. It is the portfolio published the following week, the volunteer who returns with a friend, the learner who finally ships.
              </p>
              <div className="flex flex-wrap gap-3" style={{ marginTop: 24 }}>
                <ArrowLink to="/roadmap" solid>Build your own record</ArrowLink>
                <ArrowLink to="/team">The people behind it</ArrowLink>
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {lessons.map((l, i) => (
                <Reveal key={l.n} delay={i * 0.05}>
                  <div className="grid grid-cols-[44px_1fr] gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 20 }}>
                    <span className="mono-label faint">{l.n}</span>
                    <div>
                      <div className="display" style={{ fontSize: 'clamp(1.25rem,1.8vw,1.6rem)' }}>{l.title}</div>
                      <p className="dim" style={{ fontSize: '.84rem', lineHeight: 1.65, marginTop: 5 }}>{l.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div style={{ border: '1px solid var(--line)', padding: 'clamp(22px,3vw,36px)', marginTop: 'clamp(36px,5vw,64px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
            <div>
              <div className="mono-label faint">THE INVITATION</div>
              <div className="display" style={{ fontSize: 'clamp(1.8rem,3.4vw,3rem)', marginTop: 8 }}>PUT YOUR ROOM ON THIS LEDGER.</div>
              <p className="dim" style={{ fontSize: '.84rem', marginTop: 6 }}>Schools, campuses, online communities, live projects. Bring the room; we bring the standard.</p>
            </div>
            <Link to="/roadmap" className="btn btn--solid">Start the roadmap <ArrowUpRight size={16} strokeWidth={1.5} className="arrow-ne" /></Link>
          </div>
        </div>
      </section>
    </>
  )
}