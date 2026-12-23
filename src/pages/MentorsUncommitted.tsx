import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PageHead } from '../components/UI'
import { vacatedSeats } from '../data/mentors'

export default function MentorsUncommitted() {
  return (
    <>
      <PageHead
        n="09"
        kicker="VACATED SEATS / ACCOUNTABILITY RECORD"
        title="VACATED SEATS."
        lede="Reserved as a reminder for seats left by those who could not commit."
        ghost="ZERO GOSSIP. ONE STANDARD."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {vacatedSeats.map((s, i) => (
              <article
                key={s.id}
                style={{
                  border: '1px solid var(--line)',
                  background: 'var(--bg)',
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div
                  className="aspect-square w-full flex items-center justify-center"
                  style={{ border: '1px solid var(--line)', background: 'var(--surface)' }}
                >
                  <span
                    className="display hero-emblem"
                    style={{ fontSize: '5rem', lineHeight: 1, opacity: 0.75 }}
                    aria-label="Vacated seat question mark"
                  >
                    {s.plate}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="mono-label faint">V0{i + 1}</span>
                  <span className="mono-label faint">UNCOMMITTED</span>
                </div>
                <p className="dim" style={{ fontSize: '.86rem', lineHeight: 1.55, margin: 0 }}>
                  Seat held open as a quiet marker for commitment not met.
                </p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 32 }}>
            <Link to="/mentors" className="btn btn--sm">
              <ArrowLeft size={14} strokeWidth={1.6} /> BACK TO THE COUNCIL
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
