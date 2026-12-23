import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ArrowLink, MaskLine, Reveal, SectionHead, CopyEmail } from '../components/UI'
import { memberBySlug } from '../data/team'
import { contactEmail } from '../data/site'

const member = memberBySlug('abdul-hadi')

const BLACK = [
  { t: 'Clear, practical approach to life skills', d: 'Useful beats impressive. Every method has to survive an ordinary Tuesday.' },
  { t: 'Learn adaptability', d: 'Change the plan without changing the standard.' },
  { t: 'Master deep learning', d: 'Stay with the mechanism until the surface answer stops working.' },
  { t: 'Be critical', d: 'Question the advice, including this page.' },
]

const WHITE = [
  { t: 'Five minutes of career counselling', d: 'From a distracted mind to a roadmap, in one sitting.' },
  { t: 'Communication & outreach', d: 'Say the plain true thing, then find the room that needs to hear it.' },
  { t: 'Mind and self are a different version', d: 'Bring them to work on you, the self you perform is not the self that decides.' },
  { t: 'Smart work', d: 'Effort is not a virtue when the direction is missing.' },
]

const ink = {
  background: '#000', color: '#fff',
  '--bg': '#000', '--fg': '#fff', '--muted': '#9e9e9e', '--dim': '#8a8a8a',
  '--line': 'rgba(255,255,255,.18)', '--line-soft': 'rgba(255,255,255,.09)',
} as CSSProperties

export default function MasterGray() {
  return (
    <>
      {/* ---------- the split ---------- */}
      <section className="gray-hero">
        <div className="gray-panel gray-panel--ink">
          <div className="mono-label" style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
            <span>PORTFOLIO / 2026</span>
            <span className="faint">FILE 06 / 12</span>
          </div>

          <div style={{ marginBlock: 'clamp(36px, 6vw, 84px)' }}>
            <span className="kicker-row" style={{ color: '#9e9e9e' }}>MASTER OF GRAY · THE CENTRE</span>
            <h1 className="display" style={{ fontSize: 'clamp(3.4rem, 8.4vw, 8.2rem)', marginTop: 18, lineHeight: 0.82 }}>
              <MaskLine>ABDUL</MaskLine>
              <MaskLine delay={0.07}>HADI</MaskLine>
            </h1>
            <p className="ink" style={{ fontSize: '.72rem', letterSpacing: '.16em', textTransform: 'uppercase', marginTop: 24, color: '#c4c4c4' }}>
              Initiative Lead · Strategic Architect
            </p>
          </div>

          <div className="mono-label faint">STRATEGY · STORYTELLING · PROFILE ARCHITECTURE</div>
        </div>

        <div className="gray-panel gray-panel--paper">
          <div className="mono-label" style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
            <span>THE GRAY SEAT</span>
            <span style={{ color: '#595959' }}>ON RECORD</span>
          </div>

          <div style={{ marginBlock: 'clamp(36px, 6vw, 84px)', maxWidth: 540 }}>
            <p className="em-serif" style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.95rem)', lineHeight: 1.4, margin: 0 }}>
              Half ink, half paper. The seat that decides which force a moment actually needs, then signs its name to the choice. D I S C R E E T does not compete, but Master of Gray competes directly with anyone operating on false flags, hollow promises or deceptive disclaimers.
            </p>

            <blockquote style={{ margin: 'clamp(26px, 3.4vw, 44px) 0 0', paddingLeft: 18, borderLeft: '2px solid #000' }}>
              <p className="em-serif" style={{ fontSize: 'clamp(1.02rem, 1.45vw, 1.22rem)', lineHeight: 1.55, margin: 0 }}>
                “{member?.quote}”
              </p>
              <cite className="mono-label" style={{ fontStyle: 'normal', color: '#595959', display: 'block', marginTop: 12 }}>
                SIGNATURE PHILOSOPHY
              </cite>
            </blockquote>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/roadmap" className="btn btn--solid">
              THE ROADMAP <ArrowRight size={14} strokeWidth={1.6} className="arrow-ne" />
            </Link>
            <Link to="/mentors" className="btn">
              THE MENTORS <ArrowRight size={14} strokeWidth={1.6} className="arrow-ne" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- two halves ---------- */}
      <section className="section" style={{ ...ink, paddingBottom: 0, borderBottom: '1px solid rgba(255,255,255,.18)' }}>
        <div className="wrap">
          <SectionHead
            index="01"
            label="THE PRACTICE"
            title={<>TWO HALVES.<br />ONE PERSON.</>}
            aside="Black is how the work is built. White is what leaves the room. Neither half is the whole story, and neither is allowed to cancel the other."
          />
        </div>
      </section>

      <div className="gray-split">
        <div className="gray-panel gray-panel--ink">
          <span className="kicker-row" style={{ color: '#9e9e9e' }}>BLACK / INWARD</span>
          <h2 className="display" style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.4rem)', marginTop: 14 }}>THE BLACK HALF</h2>
          <p className="dim" style={{ fontSize: '.9rem', lineHeight: 1.65, marginTop: 10, maxWidth: 420 }}>
            What gets built before anything is said out loud.
          </p>
          <div style={{ marginTop: 24 }}>
            {BLACK.map((it, i) => (
              <Reveal key={it.t} delay={i * 0.05}>
                <div className="gray-item">
                  <span className="mono-label faint">0{i + 1}</span>
                  <div>
                    <div className="display" style={{ fontSize: 'clamp(1.2rem, 1.9vw, 1.65rem)', lineHeight: 1 }}>{it.t}</div>
                    <p className="dim" style={{ fontSize: '.84rem', lineHeight: 1.6, marginTop: 7 }}>{it.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="gray-panel gray-panel--paper">
          <span className="kicker-row" style={{ color: '#595959' }}>WHITE / OUTWARD</span>
          <h2 className="display" style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.4rem)', marginTop: 14 }}>THE WHITE HALF</h2>
          <p style={{ color: '#595959', fontSize: '.9rem', lineHeight: 1.65, marginTop: 10, maxWidth: 420 }}>
            What leaves the room and changes the day it lands in.
          </p>
          <div style={{ marginTop: 24 }}>
            {WHITE.map((it, i) => (
              <Reveal key={it.t} delay={i * 0.05}>
                <div className="gray-item">
                  <span className="mono-label" style={{ color: '#595959' }}>0{i + 1}</span>
                  <div>
                    <div className="display" style={{ fontSize: 'clamp(1.2rem, 1.9vw, 1.65rem)', lineHeight: 1 }}>{it.t}</div>
                    <p style={{ color: '#595959', fontSize: '.84rem', lineHeight: 1.6, marginTop: 7 }}>{it.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- the five minutes ---------- */}
      <section className="section" style={ink}>
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <span className="kicker-row" style={{ color: '#9e9e9e' }}>02 / THE OFFER</span>
              <h2 className="display" style={{ fontSize: 'clamp(3.2rem, 7vw, 7.2rem)', marginTop: 16 }}>
                FIVE<br />MINUTES.
              </h2>
              <p className="lede" style={{ maxWidth: 560, marginTop: 22 }}>
                One conversation that turns a distracted mind into a roadmap. Five minutes, one direction, and the next move written down before you leave.
              </p>
            </div>

            <div>
              <div style={{ borderTop: '1px solid var(--line)' }}>
                {[
                  ['THE PROBLEM', 'A hundred open tabs and no order to them.'],
                  ['THE OUTPUT', 'A roadmap with the next three moves named.'],
                  ['THE FORMAT', 'Five minutes, one room, no deck.'],
                ].map(([k, v]) => (
                  <div key={k} style={{ borderBottom: '1px solid var(--line)', paddingBlock: 14 }}>
                    <div className="mono-label faint">{k}</div>
                    <p style={{ fontSize: '.9rem', lineHeight: 1.6, marginTop: 4, color: '#c4c4c4' }}>{v}</p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 24 }}>
                <a className="btn btn--solid" href={`mailto:${contactEmail}?subject=${encodeURIComponent('Five minutes, career counselling')}`}>
                  BOOK FIVE MINUTES <ArrowRight size={14} strokeWidth={1.6} className="arrow-ne" />
                </a>
                <ArrowLink to="/roadmap">BUILD THE ROADMAP</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- proof ---------- */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            index="03"
            label="ON RECORD"
            title={<>THE WORK<br />LEAVES PROOF.</>}
            aside="Not a claim about potential. A record of rooms entered, stages held and communities kept alive after the event ended."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3" style={{ borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
            {(member?.proof ?? []).map((p, i) => (
              <Reveal key={p.label} delay={i * 0.05}>
                <div style={{ borderRight: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: 'clamp(20px,2.4vw,30px)', height: '100%' }}>
                  <div className="mono-label faint">{p.label}</div>
                  <p className="dim" style={{ fontSize: '.9rem', lineHeight: 1.65, marginTop: 8 }}>{p.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-wrap gap-3" style={{ marginTop: 30 }}>
            <ArrowLink to="/mentors">The Mentors Council</ArrowLink>
            <ArrowLink to="/master-of-yin">Master of Yin</ArrowLink>
            <ArrowLink to="/master-of-yang">Master of Yang</ArrowLink>
          </div>
        </div>
      </section>

      {/* ---------- signature ---------- */}
      <section className="section" style={{ paddingBlock: 'clamp(40px, 5vw, 72px)' }}>
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <div className="mono-label faint">MASTER OF GRAY · SIGNED</div>
            <div className="script" style={{ fontSize: 'clamp(2.4rem, 4vw, 3.6rem)', lineHeight: 1.1, marginTop: 4 }}>Abdul Hadi</div>
          </div>
          <div className="mono-label faint" style={{ lineHeight: 2, textAlign: 'right' }}>
            <div className="flex items-center justify-end flex-wrap gap-2">{contactEmail}<CopyEmail email={contactEmail} /></div>
            <div>D I S C R E E T · 2026</div>
          </div>
        </div>
      </section>
    </>
  )
}