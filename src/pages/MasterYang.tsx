import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageHead, SectionHead, ArrowLink, MaskLine } from '../components/UI'
import { PolarityMeter } from '../components/Graphics'
import { memberBySlug } from '../data/team'

const sushil = memberBySlug('sushil-kumar-chellani')!
const adiyan = memberBySlug('adiyan')!

function Ikigai() {
  return (
    <svg viewBox="0 0 320 320" className="w-full h-auto max-w-[300px]" aria-label="Ikigai diagram: love, skill, need and pay">
      <g fill="none" stroke="currentColor" strokeOpacity="0.55">
        <circle cx="128" cy="128" r="86" />
        <circle cx="192" cy="128" r="86" />
        <circle cx="128" cy="192" r="86" />
        <circle cx="192" cy="192" r="86" />
      </g>
      <g fill="currentColor" fontFamily="'Special Elite', monospace" fontSize="7" letterSpacing="1.4" textAnchor="middle">
        <text x="160" y="52">WHAT YOU LOVE</text>
        <text x="160" y="272">WHAT THE WORLD NEEDS</text>
        <text x="52" y="163" transform="rotate(-90 52 163)">WHAT YOU ARE GOOD AT</text>
        <text x="268" y="163" transform="rotate(90 268 163)">WHAT YOU CAN BE PAID FOR</text>
      </g>
      <circle cx="160" cy="160" r="34" fill="var(--bg)" stroke="currentColor" />
      <text x="160" y="156" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="15" fill="currentColor" letterSpacing="2">IKIGAI</text>
      <text x="160" y="170" textAnchor="middle" fontFamily="'Special Elite', monospace" fontSize="5.6" fill="currentColor" opacity="0.6">A REASON TO GET UP</text>
    </svg>
  )
}

function GodRays() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-auto" aria-label="Abstract study of light, angle and god rays">
      <defs>
        <pattern id="ray-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="#0a1628" />
      <g stroke="#ffffff" strokeOpacity="0.14">
        <circle cx="200" cy="150" r="120" />
        <circle cx="200" cy="150" r="86" />
        <circle cx="200" cy="150" r="52" />
      </g>
      <g fill="#ffffff" opacity="0.13">
        <polygon points="200,150 90,20 130,10" />
        <polygon points="200,150 210,0 250,0" />
        <polygon points="200,150 330,30 350,60" />
        <polygon points="200,150 390,150 390,190" />
        <polygon points="200,150 320,280 280,290" />
        <polygon points="200,150 80,280 50,260" />
      </g>
      <circle cx="200" cy="150" r="44" fill="#fff" opacity="0.9" />
      <circle cx="200" cy="150" r="60" fill="url(#ray-dots)" opacity="0.25" color="#fff" />
      <text x="24" y="282" fontFamily="'Special Elite', monospace" fontSize="7" letterSpacing="2" fill="#fff" opacity="0.7">GOD RAYS / ANGLE 42° — FIELD STUDY</text>
    </svg>
  )
}

export default function MasterYang() {
  return (
    <>
      <PageHead
        n="07"
        kicker="THE YANG COUNCIL / ACTION · IKIGAI · RADIANT MOMENTUM"
        title={<>MASTER<br />OF YANG</>}
        lede={
          <>
            Yang is kinetic force, illumination and resilience at rock bottom. It is the half of the mark that moves first, takes the hit, and comes back with a better angle.
          </>
        }
        ghost="EVEN AT ROCK BOTTOM, PULL THROUGH."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
            <div>
              <span className="kicker-row">THE PHILOSOPHY / 陽</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.4rem,5.2vw,4.8rem)', marginTop: 16 }}>
                <MaskLine>MOVE FIRST.</MaskLine>
                <MaskLine delay={0.06}>LEARN LIVE.</MaskLine>
                <MaskLine delay={0.12}><span className="outline-fg">RETURN.</span></MaskLine>
              </h2>
              <p className="lede" style={{ marginTop: 18, maxWidth: 520 }}>
                Momentum without direction is noise. Yang is momentum with an address: a date, a deliverable, a room, a person on the other side of the table. Light is only useful when it lands somewhere.
              </p>
              <div className="flex flex-wrap gap-2" style={{ marginTop: 18 }}>
                {['IKIGAI', 'RESILIENCE', 'OUTREACH', 'CINEMATOGRAPHY', 'FIELD ENERGY'].map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </div>
            <div style={{ maxWidth: 420, marginInline: 'auto', width: '100%', transform: 'rotate(180deg)' }}>
              <svg viewBox="0 0 400 400" className="w-full h-auto" aria-hidden>
                <defs>
                  <pattern id="yang-dots" width="6" height="6" patternUnits="userSpaceOnUse">
                    <circle cx="1.2" cy="1.2" r="0.9" fill="currentColor" />
                  </pattern>
                </defs>
                <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="1 9" />
                <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeOpacity="0.4" />
                <circle cx="200" cy="200" r="120" fill="none" stroke="currentColor" />
                <g stroke="currentColor" strokeOpacity="0.4">
                  {Array.from({ length: 40 }).map((_, i) => {
                    const a = (i / 40) * Math.PI * 2
                    return <line key={i} x1={200 + Math.cos(a) * 160} y1={200 + Math.sin(a) * 160} x2={200 + Math.cos(a) * 174} y2={200 + Math.sin(a) * 174} />
                  })}
                </g>
                <circle cx="200" cy="200" r="120" fill={`url(#yang-dots)`} opacity="0.08" color="currentColor" />
                <text x="200" y="188" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="82" fill="currentColor" letterSpacing="4">陽</text>
                <text x="200" y="212" textAnchor="middle" fontFamily="'Special Elite', monospace" fontSize="6.4" letterSpacing="2.4" fill="currentColor" opacity="0.6">THE ACTIVE HALF</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <SectionHead
            index="01"
            label="LEAD SPOTLIGHT"
            title={<>THE IKIGAI<br />PRACTITIONER.</>}
            aside="Healthcare professional, motivator, certified trainer. The track that turns soul-searching into a working map."
          />

          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-center">
            <div>
              <div className="flex items-baseline gap-4">
                <span className="mono-label faint">01</span>
                <span className="mono-label faint">{sushil.council}</span>
              </div>
              <h3 className="display" style={{ fontSize: 'clamp(2.3rem,4.6vw,4.2rem)', marginTop: 10, lineHeight: .92 }}>SUSHIL KUMAR<br />CHELLANI</h3>
              <div className="ink dim" style={{ fontSize: '.7rem', marginTop: 10 }}>{sushil.role}</div>

              <p className="em-serif" style={{ fontSize: 'clamp(1.2rem,1.8vw,1.55rem)', lineHeight: 1.4, marginTop: 18 }}>
                “Even at rock bottom, this man knows how to pull through.”
              </p>
              <div className="mono-label faint" style={{ marginTop: 8 }}>— ABDUL HADI LAKHPATWALA, ON RECORD</div>

              <p className="lede" style={{ marginTop: 16, maxWidth: 580 }}>{sushil.bio}</p>

              <div style={{ marginTop: 20 }}>
                <PolarityMeter polarity={sushil.polarity} compact />
              </div>

              <div className="grid sm:grid-cols-3 gap-4" style={{ marginTop: 20 }}>
                {sushil.capabilities.map((c) => (
                  <div key={c.title} style={{ borderTop: '1px solid var(--line)', paddingTop: 8 }}>
                    <div className="mono-label faint">{c.tag}</div>
                    <div className="display" style={{ fontSize: '1.05rem', marginTop: 3 }}>{c.title}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3" style={{ marginTop: 24 }}>
                <Link to={`/team/${sushil.slug}`} className="btn btn--solid">OPEN STANDALONE <ArrowUpRight size={14} strokeWidth={1.5} /></Link>
                <ArrowLink to="/roadmap">Calibrate your ikigai</ArrowLink>
              </div>
            </div>

            <div style={{ border: '1px solid var(--line)', padding: 'clamp(18px,2.4vw,28px)' }}>
              <div className="flex items-center justify-between mono-label faint">
                <span>TRACK 03 / IKIGAI ENGINE</span>
                <span>4 / 4</span>
              </div>
              <div style={{ display: 'grid', placeItems: 'center', paddingBlock: 12 }}>
                <Ikigai />
              </div>
              <div className="mono-label faint" style={{ textAlign: 'center' }}>ALIGN CURIOSITY · CRAFT · NEED · SERVICE</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16">
            <div>
              <div className="flex items-baseline gap-4">
                <span className="mono-label faint">02</span>
                <span className="mono-label faint">{adiyan.council}</span>
              </div>
              <h3 className="display" style={{ fontSize: 'clamp(2.2rem,4.4vw,4rem)', marginTop: 10, lineHeight: .92 }}>ADIYAN</h3>
              <div className="ink dim" style={{ fontSize: '.7rem', marginTop: 10 }}>{adiyan.role}</div>

              <p className="em-serif" style={{ fontSize: 'clamp(1.2rem,1.8vw,1.55rem)', lineHeight: 1.4, marginTop: 18 }}>
                “Where others see light or darkness, he sees colours beyond the normal human eye — trained for art, angles, light and god rays.”
              </p>
              <div className="mono-label faint" style={{ marginTop: 8 }}>— ABDUL HADI LAKHPATWALA, ON RECORD</div>

              <p className="lede" style={{ marginTop: 16 }}>{adiyan.bio}</p>

              <div style={{ marginTop: 20 }}>
                <PolarityMeter polarity={adiyan.polarity} compact />
              </div>

              <div className="grid sm:grid-cols-3 gap-4" style={{ marginTop: 20 }}>
                {adiyan.capabilities.map((c) => (
                  <div key={c.title} style={{ borderTop: '1px solid var(--line)', paddingTop: 8 }}>
                    <div className="mono-label faint">{c.tag}</div>
                    <div className="display" style={{ fontSize: '1.05rem', marginTop: 3 }}>{c.title}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3" style={{ marginTop: 24 }}>
                <Link to={`/team/${adiyan.slug}`} className="btn btn--solid">OPEN STANDALONE <ArrowUpRight size={14} strokeWidth={1.5} /></Link>
                <ArrowLink to="/projects-impact">See the field archive</ArrowLink>
              </div>
            </div>

            <div>
              <div style={{ border: '1px solid var(--line)', padding: 8 }}>
                <GodRays />
              </div>
              <div className="flex items-center justify-between mono-label faint" style={{ marginTop: 8 }}>
                <span>CHROMATIC EYE / FIELD STUDY 001</span>
                <span>ABYSS − #0A1628</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#000', color: '#fff', '--bg': '#000', '--fg': '#fff', '--muted': '#9e9e9e', '--dim': '#6e6e6e', '--line': 'rgba(255,255,255,.18)', '--surface': '#0a0a0a' } as CSSProperties}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
            <div>
              <span className="mono-label" style={{ color: '#6e6e6e' }}>THE YANG STANDARD</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.4rem,4.4vw,4rem)', marginTop: 12 }}>ENERGY<br />WITH AN<br />ADDRESS.</h2>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,.2)' }}>
              {[
                ['01', 'SHOW UP', 'Presence is the first deliverable. A room remembers who arrived.'],
                ['02', 'TAKE THE HIT', 'Resilience is not a slogan. It is the willingness to return after the setback.'],
                ['03', 'SEE THE LIGHT', 'Find the god ray in a flat room. Framing is a form of optimism.'],
                ['04', 'BRING OTHERS', 'Momentum that does not multiply is just a sprint.'],
              ].map(([n, t, b]) => (
                <div key={n} className="grid grid-cols-[44px_1fr] gap-4" style={{ borderBottom: '1px solid rgba(255,255,255,.2)', paddingBlock: 16 }}>
                  <span className="mono-label" style={{ color: '#6e6e6e' }}>{n}</span>
                  <div>
                    <div className="display" style={{ fontSize: '1.45rem' }}>{t}</div>
                    <p className="ink" style={{ fontSize: '.74rem', lineHeight: 1.6, color: '#9e9e9e', marginTop: 4 }}>{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3" style={{ marginTop: 30 }}>
            <Link to="/roadmap" className="btn" style={{ borderColor: 'rgba(255,255,255,.3)', color: '#fff' }}>SET YOUR CADENCE <ArrowUpRight size={15} strokeWidth={1.6} /></Link>
            <Link to="/master-of-yin" className="btn" style={{ borderColor: 'rgba(255,255,255,.3)', color: '#fff' }}>MASTER OF YIN <ArrowUpRight size={15} strokeWidth={1.6} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}