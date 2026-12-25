import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Marquee, PageHead } from '../components/UI'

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
  'This is where pictures go · Library Session',
  'This is where pictures go · Campus Circle',
  'This is where pictures go · Online Room',
]

function TypewriterQuestions() {
  const [qIdx, setQIdx] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const full = QUESTIONS[qIdx]
    const delay = deleting ? 18 : charCount === full.length ? 2200 : 34

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (charCount < full.length) {
          setCharCount((c) => c + 1)
        } else {
          setDeleting(true)
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1)
        } else {
          setDeleting(false)
          setQIdx((i) => (i + 1) % QUESTIONS.length)
        }
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [charCount, deleting, qIdx])

  const shown = QUESTIONS[qIdx].slice(0, charCount)

  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="mono-label faint">Q0{qIdx + 1} / 0{QUESTIONS.length}</span>
      <p
        className="display mt-4 min-h-[3.2em]"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(1.75rem, 3.6vw, 2.8rem)',
          lineHeight: 1.08,
          letterSpacing: '0.04em',
          fontStyle: 'normal',
          textWrap: 'balance',
        }}
      >
        {shown}
        <span className="ml-0.5 inline-block h-[1em] w-[2px] align-middle" style={{ background: 'var(--fg)', opacity: 0.75 }} />
      </p>
    </div>
  )
}

export default function Why() {
  return (
    <>
      <PageHead
        title="WHY."
        lede="Before adding another certificate or borrowed script, the old frame has to come out."
      />

      {/* Statement of Motivation */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mono-label faint">STATEMENT OF MOTIVATION</span>
            <p
              className="mt-4"
              style={{ fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)', lineHeight: 1.65, textWrap: 'balance' }}
            >
              Students do not fail from a lack of effort. They stall because the system rewards repetition over clarity. We build quiet rooms where learners unlearn noise, think independently, and ship real proof.
            </p>
          </div>
        </div>
      </section>

      {/* UNLEARN slide strip */}
      <section className="section" style={{ paddingBlock: 18, background: 'var(--surface)' }}>
        <Marquee items={['UNLEARN', 'UNLEARN', 'UNLEARN', 'ADD LESS', 'SUBTRACT MORE']} />
      </section>

      {/* Typewriter Questions */}
      <section className="section">
        <div className="wrap">
          <TypewriterQuestions />
        </div>
      </section>

      {/* Research Metrics: 2x2 borderless matrix */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display h2">RESEARCH METRICS.</h2>
            <span className="mono-label faint">DATASET COMING SOON</span>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-12 text-center md:gap-x-16">
            {METRICS.map((m) => (
              <div key={m.label}>
                <div className="stat-n">{m.value}</div>
                <div className="mono-label mt-2">{m.label}</div>
                <div className="mono-label faint mt-1">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US? Sessions Gallery */}
      <section className="section">
        <div className="wrap">
          <h2 className="display h2 mb-8">WHY US?</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {SESSION_SLOTS.map((label) => (
              <div
                key={label}
                className="flex aspect-[4/3] items-center justify-center border p-5 text-center"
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
