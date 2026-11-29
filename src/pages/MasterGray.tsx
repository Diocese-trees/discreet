import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageHead, SectionHead, ArrowLink, Reveal, MaskLine } from '../components/UI'
import { InyoMark, PolarityMeter } from '../components/Graphics'
import { memberBySlug } from '../data/team'

const roster = ['abdul-hadi', 'hassan-askari', 'farooq-ahmed']

export default function MasterGray() {
  return (
    <>
      <PageHead
        n="05"
        kicker="THE GRAY COUNCIL / SYNTHESIS · BALANCE · LAW"
        title={<>MASTER<br />OF GRAY</>}
        lede={
          <>
            Gray is not the absence of colour. It is the sovereign equilibrium where light and shadow meet without blind bias — the seat that decides which force a moment actually needs.
          </>
        }
        ghost="NO STORY, NO RUBRIC, NO LIE SURVIVES THE LAW."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
            <div>
              <span className="kicker-row">THE PHILOSOPHY / 陰陽 NO CHŪ</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.2rem,4.4vw,4.2rem)', marginTop: 16 }}>
                <MaskLine>GRAY IS NOT</MaskLine>
                <MaskLine delay={0.06}>A COMPROMISE.</MaskLine>
                <MaskLine delay={0.12}><span className="outline-fg">IT IS COMMAND.</span></MaskLine>
              </h2>
              <p className="lede" style={{ marginTop: 18, maxWidth: 540 }}>
                In In’yō philosophy, the centre holds both halves without cancelling either. Strategy, law and synthesis live here: the judgement that decides when to push, when to wait, and when to refuse.
              </p>
              <div className="flex flex-wrap gap-2" style={{ marginTop: 18 }}>
                {['STRATEGY', 'SYNTHESIS', 'LAW', 'GOVERNANCE', 'POSITIONING'].map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </div>
            <div style={{ maxWidth: 420, marginInline: 'auto', width: '100%' }}>
              <InyoMark className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <SectionHead
            index="01"
            label="THE GRAY SEAT"
            title={<>THREE NAMES.<br />ONE BALANCE.</>}
            aside="Strategy, channel and law. Each holds a different edge of the same centre — and each keeps the other honest."
          />

          <div style={{ borderTop: '1px solid var(--line)' }}>
            {roster.map((slug, i) => {
              const m = memberBySlug(slug)
              if (!m) return null
              return (
                <Reveal key={slug} delay={i * 0.06}>
                  <div className="grid lg:grid-cols-[0.95fr_1.1fr_0.55fr] gap-6 lg:gap-10 items-start" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 'clamp(24px,3.4vw,40px)' }}>
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="mono-label faint">0{i + 1}</span>
                        <span className="mono-label faint">{m.role}</span>
                      </div>
                      <h3 className="display" style={{ fontSize: 'clamp(1.9rem,3.4vw,2.9rem)', marginTop: 10, lineHeight: .94 }}>{m.name}</h3>
                      <div className="ink dim" style={{ fontSize: '.68rem', marginTop: 8 }}>{m.domain}</div>
                      <div className="mono-label faint" style={{ marginTop: 10 }}>{m.council}</div>
                    </div>
                    <div>
                      <p className="em-serif" style={{ fontSize: 'clamp(1.1rem,1.55vw,1.4rem)', lineHeight: 1.4 }}>“{m.quote}”</p>
                      <div className="mono-label faint" style={{ marginTop: 8 }}>{m.quoteSource}</div>
                      <p className="dim" style={{ fontSize: '.82rem', lineHeight: 1.65, marginTop: 12 }}>{m.bio}</p>
                    </div>
                    <div>
                      <PolarityMeter polarity={m.polarity} compact />
                      <Link to={`/team/${m.slug}`} className="btn btn--sm" style={{ marginTop: 18, width: '100%' }}>
                        OPEN DOSSIER <ArrowUpRight size={13} strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">
            <div>
              <span className="kicker-row">THE GRAY PRACTICE</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>WHAT THE<br />CENTRE DOES.</h2>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {[
                ['01', 'DECIDES EARLY, CHANGES RARELY', 'A slow decision is expensive. A reversed decision is more expensive. Gray buys clarity before commitment.'],
                ['02', 'SEES THE TRAP IN THE OBVIOUS MOVE', 'The centre is not neutral. It is the position from which the whole board becomes legible.'],
                ['03', 'SIGNS THE WORK', 'Strategy without ownership is a suggestion. The Gray seat carries the signature and the consequence.'],
                ['04', 'BALANCES BOTH HALVES', 'Light without structure burns out. Shadow without momentum calcifies. The centre schedules both.'],
              ].map(([n, t, b]) => (
                <div key={n} className="grid grid-cols-[44px_1fr] gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 16 }}>
                  <span className="mono-label faint">{n}</span>
                  <div>
                    <div className="display" style={{ fontSize: '1.35rem' }}>{t}</div>
                    <p className="dim" style={{ fontSize: '.8rem', lineHeight: 1.6, marginTop: 4 }}>{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3" style={{ marginTop: 30 }}>
            <ArrowLink to="/team" solid>The full collective</ArrowLink>
            <ArrowLink to="/master-of-yin">Master of Yin</ArrowLink>
            <ArrowLink to="/master-of-yang">Master of Yang</ArrowLink>
          </div>
        </div>
      </section>
    </>
  )
}