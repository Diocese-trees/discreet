import { Link } from 'react-router-dom'
import { PageHead, Reveal } from '../components/UI'
import { alliedBrands } from '../data/site'

export default function Brands() {
  return (
    <>
      <PageHead
        n="10B"
        kicker=""
        title="BRANDS."
        lede="Allied brands and community wings aligned with D I S C R E E T."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {alliedBrands.map((b) => (
              <Reveal key={b.name}>
                <article className="border p-6" style={{ borderColor: 'var(--line)' }}>
                  <span className="mono-label faint">{b.n}</span>
                  <h2 className="display mt-1 text-2xl tracking-[0.06em]">{b.name}</h2>
                  <p className="mono-label mt-2 opacity-75">{b.role}</p>
                  <p className="mt-2 text-sm opacity-80">{b.body}</p>
                  <p className="mono-label faint mt-3">{b.lead}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div
            className="mt-12 flex flex-wrap items-center gap-6 border-t pt-6"
            style={{ borderColor: 'var(--line)' }}
          >
            <Link to="/partners" className="btn btn--sm">
              VIEW PARTNERS
            </Link>
            <Link to="/contact" className="btn btn--sm">
              DIAL US
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
