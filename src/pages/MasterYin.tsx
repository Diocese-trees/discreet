import { asset } from '../lib/asset'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageHead, SectionHead, ArrowLink, MaskLine, Plate } from '../components/UI'
import { Seal, PolarityMeter } from '../components/Graphics'
import { memberBySlug } from '../data/team'

const afshan = memberBySlug('afshan-sohrab')!

export default function MasterYin() {
  return (
    <>
      <PageHead
        n="06"
        kicker="THE YIN COUNCIL / FORM · SILENCE · VISUAL IDENTITY"
        title={<>MASTER<br />OF YIN</>}
        lede={
          <>
            Yin is depth, stillness and structural precision — the power to command attention without speaking a single word. It is the half of the mark that makes the other half legible.
          </>
        }
        ghost="DESIGN NEEDS TO CHANGE."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
            <div>
              <span className="kicker-row">THE PHILOSOPHY / 陰</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.4rem,5vw,4.6rem)', marginTop: 16 }}>
                <MaskLine>SILENCE</MaskLine>
                <MaskLine delay={0.06}>IS A</MaskLine>
                <MaskLine delay={0.12}><span className="outline-fg">STRUCTURE.</span></MaskLine>
              </h2>
              <p className="lede" style={{ marginTop: 18, maxWidth: 520 }}>
                The monochrome identity is not restraint for its own sake. It is a system: condensed display type against typewriter ink, a hairline border that refuses decoration, a seal that carries the whole promise in one circle.
              </p>
              <div className="grid grid-cols-3 gap-4" style={{ marginTop: 24 }}>
                {[
                  ['01', 'FORM', 'Grid, mark, hierarchy.'],
                  ['02', 'SILENCE', 'No noise. No neon.'],
                  ['03', 'IDENTITY', 'A body that remembers.'],
                ].map(([n, t, b]) => (
                  <div key={n} style={{ borderTop: '1px solid var(--line)', paddingTop: 8 }}>
                    <div className="mono-label faint">{n}</div>
                    <div className="display" style={{ fontSize: '1.3rem', marginTop: 4 }}>{t}</div>
                    <div className="ink faint" style={{ fontSize: '.56rem', marginTop: 4 }}>{b}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ border: '1px solid var(--line)', padding: 10, background: '#fff' }}>
                <img src={asset("/plates/seal-original.jpg")} alt="Official D I S C R E E T clasped-hands seal designed by Afshan Sohrab" loading="lazy" decoding="async" style={{ width: '100%', display: 'block' }} />
              </div>
              <div className="flex items-center justify-between mono-label faint" style={{ marginTop: 10 }}>
                <span>THE OFFICIAL SEAL / AS DELIVERED</span>
                <span>AFSHAN / DESIGNED BY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-16">
            <div>
              <span className="kicker-row">LEAD SPOTLIGHT / 01</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.4rem,4.4vw,4rem)', marginTop: 14 }}>AFSHAN<br />SOHRAB</h2>
              <div className="ink dim" style={{ fontSize: '.72rem', marginTop: 8 }}>MASTER OF YIN · VISUAL IDENTITY ARCHITECT</div>
              <div style={{ marginTop: 20 }}>
                <PolarityMeter polarity={afshan.polarity} compact />
              </div>
              <div className="flex flex-col gap-2" style={{ marginTop: 22 }}>
                <Link to={`/team/${afshan.slug}`} className="btn btn--solid">
                  OPEN STANDALONE <ArrowUpRight size={14} strokeWidth={1.5} />
                </Link>
                <Link to="/team" className="btn btn--sm">THE COLLECTIVE</Link>
              </div>
            </div>

            <div>
              <div className="mono-label faint">ON RECORD — ABDUL HADI LAKHPATWALA</div>
              <p className="em-serif" style={{ fontSize: 'clamp(1.35rem,2.2vw,2rem)', lineHeight: 1.34, marginTop: 10 }}>
                “An eye for detail with a sharper brush — our painter, scribe and artist who gives DISCREET the voice, noise, glamour and touch it needs to be heard without ever speaking a word.”
              </p>
              <p className="lede" style={{ marginTop: 18, maxWidth: 640 }}>
                {afshan.bio}
              </p>
              <div className="grid sm:grid-cols-2 gap-x-8" style={{ marginTop: 22, borderTop: '1px solid var(--line)' }}>
                {afshan.capabilities.map((c) => (
                  <div key={c.title} style={{ borderBottom: '1px solid var(--line)', paddingBlock: 12 }}>
                    <div className="mono-label faint">{c.tag}</div>
                    <div className="display" style={{ fontSize: '1.25rem', marginTop: 2 }}>{c.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            index="02"
            label="THE VISUAL CRAFT"
            title={<>THE MARK,<br />THE OBJECT,<br />THE BANNER.</>}
            aside="Every artifact below is human-crafted and signed. No raw AI-generated asset enters the visual identity."
          />

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Plate src={asset("/plates/mockup-polo.jpg")} alt="Matte black DISCREET polo mockup, front view" tint="ink" caption="(07) MOCKUPS — FRONT / CHEST WORDMARK" meta="MATTE BLACK" ratio="4 / 3" />
              <div className="mono-label faint" style={{ marginTop: 8 }}>GARMENT 01 — POLO / STUDIO SHOT</div>
            </div>
            <div>
              <Plate src={asset("/plates/mockup-polo-02.jpg")} alt="Matte black DISCREET polo mockup, flat lay with sleeve detail" tint="ink" caption="(07) MOCKUPS — SIDE / SLEEVE TYPE" meta="STUDIO PLATE" ratio="4 / 3" />
              <div className="mono-label faint" style={{ marginTop: 8 }}>GARMENT 01 — POLO / DETAIL</div>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <div className="plate" style={{ background: '#000', color: '#fff', aspectRatio: '21 / 7', padding: 'clamp(20px,4vw,56px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div className="flex items-center justify-between" style={{ color: '#9e9e9e' }}>
                  <span className="mono-label">BANNER SYSTEM / 1584 × 396</span>
                  <span className="mono-label">MONOCHROME ONLY</span>
                </div>
                <div className="display" style={{ fontSize: 'clamp(2.4rem, 7.5vw, 7rem)', letterSpacing: '.22em', lineHeight: .9 }}>DISCREET</div>
                <div className="flex items-end justify-between gap-4">
                  <span className="mono-label" style={{ color: '#9e9e9e' }}>FROM LEARNER, BY LEARNERS</span>
                  <span className="script" style={{ fontSize: 'clamp(1.6rem,2.4vw,2.2rem)' }}>Afshan</span>
                </div>
                <div className="plate-cap" style={{ borderTop: '1px solid rgba(255,255,255,.14)' }}>
                  <span>LINKEDIN BANNER — WIDE-TRACKED WORDMARK</span>
                  <span>Designed by Afshan</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8" style={{ marginTop: 34 }}>
            <div>
              <div className="mono-label faint">(07) MOCKUPS / SPEC</div>
              <h3 className="display" style={{ fontSize: 'clamp(1.8rem,2.8vw,2.4rem)', marginTop: 8 }}>THE MATTE<br />BLACK POLO.</h3>
              <p className="dim" style={{ fontSize: '.84rem', lineHeight: 1.6, marginTop: 10 }}>
                A single chest placement. A quiet sleeve line. Nothing that shouts the brand before the wearer speaks.
              </p>
              <div style={{ width: 110, marginTop: 18 }}>
                <Seal className="w-full h-auto" />
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {[
                ['GARMENT', 'Matte black polo — #141414 / #111111'],
                ['FRONT', 'Minimal chest placement, DISCREET wordmark'],
                ['SIDE', 'Subtle sleeve and side-profile typography'],
                ['SIGNATURE', '(07) MOCKUPS // DISCREET — DESIGNED BY AFSHAN'],
                ['RULE', '1px hairlines · no gradients · no drop shadows'],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 13 }}>
                  <span className="mono-label faint">{k}</span>
                  <span className="ink" style={{ fontSize: '.76rem' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3" style={{ marginTop: 28 }}>
            <ArrowLink to="/team/afshan-sohrab" solid>Afshan’s landing page</ArrowLink>
            <ArrowLink to="/master-of-yang">Master of Yang</ArrowLink>
          </div>
        </div>
      </section>
    </>
  )
}