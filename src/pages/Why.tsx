import { Link } from 'react-router-dom'
import { PageHead, Reveal } from '../components/UI'

const QUESTIONS = [
  'Why do graduates spend four years collecting credits yet freeze when asked to ship one real piece of work?',
  'Why does career advice add more noise when the real gap is subtracting borrowed scripts?',
  'What happens when a room rewards judgment and proof instead of loud titles?',
  'How do we prepare students in Karachi and across Pakistan for work that actually exists?',
]

const METRICS = [
  { label: 'Sessions Held', value: 'TBD', note: 'Dataset coming soon' },
  { label: 'Learners Reached', value: 'TBD', note: 'Dataset coming soon' },
  { label: 'Artifacts Shipped', value: 'TBD', note: 'Dataset coming soon' },
  { label: 'Verified Mentors', value: 'TBD', note: 'Dataset coming soon' },
]

const SESSION_SLOTS = [
  'Library Session · Karachi',
  'Campus Circle · Q&A',
  'Online Room · Proof Review',
]

export default function Why() {
  return (
    <>
      <PageHead
        title="WHY DISCREET."
        lede="Before adding another certificate or borrowed script, the old frame has to come out."
      />

      {/* Important Questions */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="display h2 mb-8">IMPORTANT QUESTIONS.</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {QUESTIONS.map((q, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <article
                  className="border p-6 md:p-7"
                  style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
                >
                  <span className="mono-label faint">Q0{i + 1}</span>
                  <p className="mt-3 text-base leading-relaxed" style={{ textWrap: 'balance' }}>
                    {q}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research Metrics (Dataset Coming Soon) */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display h2">RESEARCH METRICS.</h2>
            <span className="mono-label faint">DATASET COMING SOON</span>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {METRICS.map((m) => (
              <div
                key={m.label}
                className="border p-6"
                style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
              >
                <div className="stat-n">{m.value}</div>
                <div className="mono-label mt-2">{m.label}</div>
                <div className="mono-label faint mt-1">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sessions Gallery (Reserved Frames) */}
      <section className="section">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display h2">OUR SESSIONS.</h2>
            <span className="mono-label faint">PHOTOS BEING ADDED</span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {SESSION_SLOTS.map((label) => (
              <div
                key={label}
                className="flex aspect-[4/3] items-center justify-center border p-4 text-center"
                style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
              >
                <span className="mono-label faint">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/roadmap" className="btn btn--solid">
              TAKE THE ROADMAP
            </Link>
            <Link to="/contact" className="btn">
              DIAL US
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
