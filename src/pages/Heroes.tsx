import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHead, SectionHead, ArrowLink, Reveal, MaskLine } from '../components/UI'
import { asset } from '../lib/asset'

/* The major goal, named. One social worker, one programmer,
   one scientist, one innovator: the feats DISCREET exists to match. */
const inkHeroes = [
  {
    n: '01',
    tag: 'THE SCIENTIST',
    name: 'DR. ABDUS SALAM',
    years: '1926 to 1996',
    photo: asset('/plates/hero-abdus-salam.jpg'),
    alt: 'Dr. Abdus Salam, theoretical physicist and Nobel laureate',
    feat: 'First Pakistani and first Muslim Nobel laureate in science. Unified two of nature’s forces, then spent his life building science institutions for the developing world.',
    lesson: 'Depth travels. Master the mechanism first; the recognition follows the work.',
  },
  {
    n: '02',
    tag: 'THE PROGRAMMER',
    name: 'ARFA KARIM',
    years: '1995 to 2012',
    photo: asset('/plates/hero-arfa-karim.jpg'),
    alt: 'Arfa Karim, the youngest Microsoft Certified Professional',
    feat: 'Youngest Microsoft Certified Professional in the world at nine. A student from Faisalabad who proved a Pakistani child could stand on a global technical floor.',
    lesson: 'Proof has no age. Ship one real artifact and the room has to take you seriously.',
  },
]

const paperHeroes = [
  {
    n: '03',
    tag: 'THE SOCIAL WORKER',
    name: 'ABDUL SATTAR EDHI',
    years: '1928 to 2016',
    photo: asset('/plates/hero-edhi.jpg'),
    alt: 'Abdul Sattar Edhi, founder of the Edhi Foundation',
    feat: 'Built the world’s largest volunteer ambulance network from a single room in Karachi, with no capital, no office and no permission asked.',
    lesson: 'Service scales when it stops waiting for funding. Start with one cradle, one ambulance, one street.',
  },
  {
    n: '04',
    tag: 'THE INNOVATOR',
    name: 'ASMA JAHANGIR',
    years: '1952 to 2018',
    photo: asset('/plates/hero-asma-jahangir.jpg'),
    alt: 'Asma Jahangir, human rights lawyer and innovator of legal aid in Pakistan',
    feat: 'Built human-rights machinery where none existed: Pakistan’s first legal-aid cells, the Human Rights Commission, and a seat at the bar no woman had held before.',
    lesson: 'Innovation is also institutional. Build the structure that outlives your argument.',
  },
]

function HeroEntry({ h, align }: { h: (typeof inkHeroes)[number]; align: 'left' | 'right' }) {
  return (
    <Reveal>
      <div className={`hall-entry ${align === 'right' ? 'hall-entry--right' : ''}`}>
        <div className="hall-photo">
          <img src={h.photo} alt={h.alt} loading="lazy" decoding="async" />
        </div>
        <div className="hall-meta">
          <div className="flex items-baseline justify-between gap-4">
            <span className="mono-label faint">{h.n}</span>
            <span className="mono-label">{h.tag}</span>
          </div>
          <h3 className="display" style={{ fontSize: 'clamp(1.9rem,3.4vw,3.2rem)', lineHeight: .92, marginTop: 8 }}>{h.name}</h3>
          <div className="hall-years">{h.years}</div>
          <p className="hall-feat">{h.feat}</p>
        </div>
      </div>
    </Reveal>
  )
}

export default function Heroes() {
  return (
    <>
      <PageHead
        n="05"
        kicker="THE HALL OF HEROES / THE BAR WE INTEND TO MATCH"
        title={<>THE<br />HEROES.</>}
        lede={
          <>
            DISCREET’s major goal is not inspiration. It is parity: to achieve the feats once achieved by heroes. Four Pakistanis who reached the summit from ordinary streets, dissected below the way the mark is split, ink against paper.
          </>
        }
        ghost="THE FEAT IS THE STANDARD."
      />

      {/* the diagonal dissection: ink triangle (depth) against paper triangle (motion) */}
      <section className="heroes-split" aria-label="Heroes split diagonally: depth against motion">
        <div className="heroes-layer heroes-layer--ink">
          <div className="heroes-inner heroes-inner--ink">
            <div className="flex items-center justify-between" style={{ opacity: .55 }}>
              <span className="mono-label">陰 · DEPTH</span>
              <span className="mono-label">THE MIND</span>
            </div>
            {inkHeroes.map((h) => <HeroEntry key={h.n} h={h} align="left" />)}
          </div>
        </div>
        <div className="heroes-layer heroes-layer--paper">
          <div className="heroes-inner heroes-inner--paper">
            {paperHeroes.map((h) => <HeroEntry key={h.n} h={h} align="right" />)}
            <div className="flex items-center justify-between" style={{ opacity: .55, marginTop: 'clamp(18px,3vh,36px)' }}>
              <span className="mono-label">陽 · MOTION</span>
              <span className="mono-label">THE HAND</span>
            </div>
          </div>
        </div>
        <div className="heroes-seam" aria-hidden="true">
          <span className="mono-label">IN’YŌ</span>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <SectionHead
            index="01"
            label="THE FEAT LEDGER"
            title={<>WHAT EACH ONE\nPROVED.</>}
            aside="Honest feats, on the record. No mythology, no exaggeration: each line is a documented, checkable achievement."
          />

          <div style={{ borderTop: '1px solid var(--line)' }}>
            {[...inkHeroes, ...paperHeroes].map((h, i) => (
              <Reveal key={h.n} delay={i * 0.04}>
                <div className="grid md:grid-cols-[64px_1fr_1.2fr_1fr] gap-4 md:gap-8" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 'clamp(18px,2.6vw,28px)' }}>
                  <span className="mono-label faint">{h.n}</span>
                  <div>
                    <div className="display" style={{ fontSize: 'clamp(1.3rem,2vw,1.8rem)', lineHeight: 1 }}>{h.name}</div>
                    <div className="mono-label faint" style={{ marginTop: 6 }}>{h.tag} · {h.years}</div>
                  </div>
                  <p className="dim" style={{ fontSize: '.86rem', lineHeight: 1.65 }}>{h.feat}</p>
                  <p className="em-serif" style={{ fontSize: 'clamp(1.05rem,1.4vw,1.25rem)', lineHeight: 1.4 }}>{h.lesson}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-wrap gap-3" style={{ marginTop: 30 }}>
            <ArrowLink to="/roadmap" solid>Start matching them</ArrowLink>
            <ArrowLink to="/mission-vision-goal">Back to the goal</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 0 }}>
        <div className="relative" style={{ minHeight: 'min(72vh, 620px)', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#000', color: '#fff' }}>
          <div className="wrap relative" style={{ paddingBlock: 'clamp(56px,8vw,100px)' }}>
            <span className="mono-label" style={{ color: '#9e9e9e' }}>THE MAJOR GOAL / RESTATED</span>
            <h2 className="display" style={{ fontSize: 'clamp(2.2rem,5vw,4.8rem)', marginTop: 18, maxWidth: 1000, lineHeight: .92 }}>
              <MaskLine>NOT TO ADMIRE THE HEROES.</MaskLine>
              <MaskLine delay={0.08}>TO <span className="outline-fg" style={{ WebkitTextStrokeColor: '#fff' }}>MATCH</span> THEM.</MaskLine>
            </h2>
            <div className="flex flex-wrap gap-3" style={{ marginTop: 28 }}>
              <Link to="/roadmap" className="btn" style={{ borderColor: 'rgba(255,255,255,.3)', color: '#fff' }}>
                GET YOUR ROADMAP <ArrowRight size={15} strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
