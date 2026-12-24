import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PageHead } from '../components/UI'

export default function ThankYou() {
  return (
    <>
      <PageHead
        n="15"
        kicker=""
        title="THANK YOU."
        lede="A short letter for everyone who built a room, held a standard, or chose clarity."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <article
            className="mx-auto"
            style={{
              maxWidth: '62ch',
              border: '1px solid var(--line)',
              background: 'var(--surface)',
              padding: 'clamp(28px, 5vw, 56px)',
              lineHeight: 1.72,
              textWrap: 'balance',
            }}
          >
            <div className="mono-label faint" style={{ marginBottom: 20 }}>
              KARACHI / ONLINE PAKISTAN · 2026
            </div>

            <p style={{ fontSize: '1.05rem', marginBottom: 18 }}>
              To every learner who showed up in a library, a park, or a late-night online room: thank you for choosing direction over distraction.
            </p>
            <p style={{ fontSize: '1.05rem', marginBottom: 18 }}>
              To the mentors and partners who gave real time instead of stage advice: thank you for keeping the standard honest and grounded in proof.
            </p>
            <p style={{ fontSize: '1.05rem', marginBottom: 18 }}>
              Special gratitude to <strong>Afshan Sohrab</strong> (Master of Yin) and <strong>Noorie</strong> for shaping the official marks and visual spine of <span className="whitespace-nowrap">D I S C R E E T</span> with restraint and care.
            </p>
            <p style={{ fontSize: '1.05rem', marginBottom: 28 }}>
              And to the Hall of Heroes standard: not to admire from a distance, but to match that discipline and service in our own work.
            </p>

            <div style={{ borderTop: '1px solid var(--line)', paddingTop: 18 }}>
              <div className="signature" style={{ fontSize: '2.2rem' }}>Abdul Hadi</div>
              <div className="mono-label faint" style={{ marginTop: 6 }}>
                ABDUL HADI LAKHPATWALA · <span className="whitespace-nowrap">MASTER OF GRAY</span>
              </div>
            </div>
          </article>

          <div className="mt-7 flex justify-center">
            <Link to="/" className="btn btn--sm">
              <ArrowLeft size={14} strokeWidth={1.6} /> BACK TO HOME
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
