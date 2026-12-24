import { ArrowRight } from 'lucide-react'
import { PageHead, SectionHead, ArrowLink, Reveal, MaskLine, Marquee, CopyEmail } from '../components/UI'
import { Seal } from '../components/Graphics'
import { Link } from 'react-router-dom'
import { officialPartners, alliedBrands, contactEmail } from '../data/site'

export default function Partners() {
  return (
    <>
      <PageHead
        n="10"
        kicker="THE ECOSYSTEM / VALUE EXCHANGE · NOT LOGO WALLS"
        title={<>PARTNERS<br />&amp; BRANDS</>}
        lede={
          <>
            Eight official partners and five allied brands, onboarded before a single rupee of capital existed. Every alliance is an exchange of real work, not a rented logo on a slide.
          </>
        }
        ghost="PARTNERSHIP IS A PROMISE WITH A DELIVERABLE ATTACHED."
      />

      <div className="wrap pb-4">
        <div className="flex flex-wrap gap-3">
          <Link to="/brands" className="btn btn--sm">VIEW ALLIED BRANDS</Link>
          <Link to="/contact" className="btn btn--sm">DIAL US</Link>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-start">
            <div>
              <span className="kicker-row">WHY THEY CAME EARLY</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.2rem,4.4vw,4.2rem)', marginTop: 16 }}>
                <MaskLine>NO CAPITAL.</MaskLine>
                <MaskLine delay={0.06}>NO PROBLEM.</MaskLine>
                <MaskLine delay={0.12}><span className="outline-fg">ONLY ALIGNMENT.</span></MaskLine>
              </h2>
              <p className="lede" style={{ marginTop: 18, maxWidth: 480 }}>
                DISCREET launched its partner map with zero starting capital, proof that the right room, the right sentence and the right standard can earn backing before a bank account exists. Each partner brings a capability the learners actually need.
              </p>
              <div className="flex flex-wrap gap-2" style={{ marginTop: 18 }}>
                {['FOOD', 'DIGITAL', 'OUTREACH', 'BRANDING', 'LEGAL', 'COMMUNITY', 'ENTERPRISE', 'CAMPUS'].map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div style={{ border: '1px solid var(--line)', padding: 'clamp(18px,2.4vw,28px)' }}>
                <div className="stat-n">08<sup>+</sup></div>
                <div className="mono-label faint" style={{ marginTop: 8 }}>OFFICIAL PARTNERS</div>
                <p className="dim" style={{ fontSize: '.78rem', lineHeight: 1.55, marginTop: 6 }}>Onboarded before public launch, each with a named role.</p>
              </div>
              <div style={{ border: '1px solid var(--line)', padding: 'clamp(18px,2.4vw,28px)' }}>
                <div className="stat-n">05</div>
                <div className="mono-label faint" style={{ marginTop: 8 }}>ALLIED BRANDS</div>
                <p className="dim" style={{ fontSize: '.78rem', lineHeight: 1.55, marginTop: 6 }}>Community wings and specialist sub-brands.</p>
              </div>
              <div style={{ border: '1px solid var(--line)', padding: 'clamp(18px,2.4vw,28px)' }}>
                <div className="stat-n">0</div>
                <div className="mono-label faint" style={{ marginTop: 8 }}>LOGO-ONLY DEALS</div>
                <p className="dim" style={{ fontSize: '.78rem', lineHeight: 1.55, marginTop: 6 }}>No partner enters without contributing labour.</p>
              </div>
              <div style={{ border: '1px solid var(--line)', padding: 'clamp(18px,2.4vw,28px)' }}>
                <div className="stat-n">100<sup>%</sup></div>
                <div className="mono-label faint" style={{ marginTop: 8 }}>VALUE EXCHANGE</div>
                <p className="dim" style={{ fontSize: '.78rem', lineHeight: 1.55, marginTop: 6 }}>Transparent, documented, cross-checked.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <SectionHead
            index="01"
            label="THE OFFICIAL EIGHT"
            title={<>NAMED.<br />NOT SPONSORED.</>}
            aside="Each partner is a working part of the machine, food, reach, hiring, legality, enterprise access and campus energy."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4" style={{ borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
            {officialPartners.map((p, i) => (
              <Reveal key={p.n} delay={(i % 4) * 0.04}>
                <div className="pol-card" style={{ minHeight: 230, height: '100%' }}>
                  <div className="flex items-center justify-between">
                    <span className="card-index">P·{p.n}</span>
                    <ArrowRight size={15} strokeWidth={1.4} className="dim" />
                  </div>
                  <h3 className="display" style={{ fontSize: 'clamp(1.4rem,1.9vw,1.85rem)', marginTop: 16, lineHeight: .98 }}>{p.name}</h3>
                  <div className="mono-label dim" style={{ marginTop: 8 }}>{p.role}</div>
                  <p className="dim" style={{ fontSize: '.8rem', lineHeight: 1.6, marginTop: 10 }}>{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            index="02"
            label="ALLIED BRANDS & SUB-WINGS"
            title={<>THE WIDER<br />CONSTELLATION.</>}
            aside="Specialist brands that plug into the initiative as media arms, communities, strategy desks and technical partners."
          />
          <div style={{ borderTop: '1px solid var(--line)' }}>
            {alliedBrands.map((b, i) => (
              <Reveal key={b.n} delay={i * 0.04}>
                <div className="grid lg:grid-cols-[70px_1fr_1.1fr_auto] gap-4 lg:gap-8 items-baseline" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 'clamp(18px,2.4vw,26px)' }}>
                  <span className="mono-label faint">{b.n}</span>
                  <div>
                    <div className="display" style={{ fontSize: 'clamp(1.4rem,2.2vw,2rem)' }}>{b.name}</div>
                    <div className="mono-label faint" style={{ marginTop: 4 }}>{b.role}</div>
                  </div>
                  <p className="dim" style={{ fontSize: '.84rem', lineHeight: 1.6 }}>{b.body}</p>
                  <div className="ink dim" style={{ fontSize: '.62rem', letterSpacing: '.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{b.lead}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 0 }}>
        <Marquee
          items={[
            'MAMA’S NUGGETS', 'PIXELBEE', 'EMPLOWISE', 'RISE HARBOUR', 'ALFAAZ COMMONS', 'FUTURE PATH', 'OPTISPHERE', 'UNIPADEL', 'NAQSH OBJECTS', 'TCN', 'ADVEGEN', 'AI BAITHAK',
          ]}
        />
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split-diagram">
            <div>
              <div className="sd-num">THE<br />EXCHANGE.</div>
              <p style={{ fontSize: '.9rem', lineHeight: 1.65, marginTop: 16, opacity: .82 }}>
                What a partner receives for entering the room honestly: access to a real cohort of learners, a named role in a live programme, co-authored artifacts, and a standard of execution that protects their reputation instead of spending it.
              </p>
              <div className="mono-label" style={{ marginTop: 18, opacity: .7 }}>REACH · CREDIBILITY · ACCESS · CO-AUTHORSHIP</div>
            </div>
            <div>
              <div className="sd-num">THE<br />LINE.</div>
              <p className="dim" style={{ fontSize: '.9rem', lineHeight: 1.65, marginTop: 16 }}>
                What we refuse, regardless of the cheque: pay-to-lecture stages, logo-only partnerships, predatory upselling to students, data sale, and any offer that requires us to overstate what we have actually done.
              </p>
              <div className="mono-label faint" style={{ marginTop: 18 }}>REFUSED · DOCUMENTED · NON-NEGOTIABLE</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16" style={{ marginTop: 'clamp(36px,5vw,64px)' }}>
            <div>
              <span className="kicker-row">THE PROTOCOL</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>THREE STEPS<br />TO A DATED DEAL.</h2>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {[
                ['01', 'A WRITTEN BRIEF', 'One page: what the partner contributes, what the learners receive, which room and which date. No decks longer than two pages.'],
                ['02', 'A CROSS-CHECK', 'Terms reviewed against the governance covenants and the anti-fluff doctrine, often with Future Path Organization and ALFAAZ Commons at the table.'],
                ['03', 'A NAMED OWNER', 'Every alliance carries a person’s name on both sides. If nobody owns it, it does not happen.'],
              ].map(([n, t, b]) => (
                <div key={n} className="grid grid-cols-[44px_1fr] gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 18 }}>
                  <span className="mono-label faint">{n}</span>
                  <div>
                    <div className="display" style={{ fontSize: '1.3rem' }}>{t}</div>
                    <p className="dim" style={{ fontSize: '.82rem', lineHeight: 1.6, marginTop: 4 }}>{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4" style={{ marginTop: 32 }}>
            <a href={`mailto:${contactEmail}?subject=Partnership%20brief%20for%20D%20I%20S%20C%20R%20E%20E%20T`} className="btn btn--solid">
              Propose a partnership <ArrowRight size={16} strokeWidth={1.5} className="arrow-ne" />
            </a>
            <CopyEmail email={contactEmail} />
            <ArrowLink to="/projects-impact">See the work</ArrowLink>
            <Seal className="w-16 h-16" />
          </div>
        </div>
      </section>
    </>
  )
}