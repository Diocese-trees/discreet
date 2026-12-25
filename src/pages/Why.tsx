import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHead } from '../components/UI'

const QUESTIONS: { prefix: string; text: string }[] = [
  {
    prefix: 'WHAT IF',
    text: 'a student did not have to race, and instead collaborated across team projects to bring ideas to life?',
  },
  {
    prefix: 'WHY',
    text: 'do graduates spend four years collecting credits yet freeze when asked to ship one real piece of work?',
  },
  {
    prefix: 'WHAT',
    text: 'happens when a room rewards judgment and proof instead of loud titles?',
  },
  {
    prefix: 'WHY',
    text: 'does career advice add more noise when the real gap is subtracting borrowed scripts?',
  },
]

const METRICS = [
  { label: 'Sessions Held', value: '?' },
  { label: 'Learners Reached', value: '?' },
  { label: 'Artifacts Shipped', value: '?' },
  { label: 'Verified Mentors', value: '?' },
]

const SESSION_SLOTS = [
  { label: 'This is where pictures go · Library Session', desc: 'Optional description for this session.' },
  { label: 'This is where pictures go · Campus Circle', desc: 'Optional description for this session.' },
  { label: 'This is where pictures go · Online Room', desc: 'Optional description for this session.' },
]

function TypewriterQuestions() {
  const [qIdx, setQIdx] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const full = QUESTIONS[qIdx].text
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

  const current = QUESTIONS[qIdx]
  const shown = current.text.slice(0, charCount)

  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2
        className="display"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)',
          letterSpacing: '0.06em',
          lineHeight: 1,
        }}
      >
        {current.prefix}
      </h2>
      <p
        className="display mt-4 min-h-[3.2em]"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)',
          lineHeight: 1.08,
          letterSpacing: '0.03em',
          fontStyle: 'normal',
          textWrap: 'balance',
        }}
      >
        {shown}
        <span
          className="ml-0.5 inline-block h-[0.95em] w-[2px] align-middle"
          style={{ background: 'var(--fg)', opacity: 0.75 }}
        />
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

      {/* Master of Gray Quote */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <blockquote className="mx-auto max-w-2xl text-center" style={{ border: 'none', padding: 0, background: 'transparent' }}>
            <p
              style={{
                fontSize: 'clamp(1.08rem, 1.45vw, 1.3rem)',
                lineHeight: 1.65,
                textWrap: 'balance',
                margin: 0,
              }}
            >
              Students or kids have never failed. They get stuck only because the system has gaps. We identify gaps and build chambers where learners explore, think critically, and identify their hidden talent. Enough with talks, discussions &amp; boiler rooms. It is time the clients (kids) get to choose.
            </p>
            <footer className="mono-label faint mt-5" style={{ padding: 0, border: 'none' }}>
              ~ Master of Gray
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Full-page UNLEARN statement (opposing colors) */}
      <section
        className="flex min-h-[70vh] items-center justify-center px-6"
        style={{ background: 'var(--fg)', color: 'var(--bg)' }}
      >
        <h2
          className="display text-center leading-none"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(5rem, 22vw, 18rem)',
            letterSpacing: '0.06em',
            margin: 0,
          }}
        >
          UNLEARN
        </h2>
      </section>

      {/* Typewriter Questions */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <TypewriterQuestions />
        </div>
      </section>

      {/* What Does the Research Say? (Borderless 2x2 matrix with ?) */}
      <section className="section">
        <div className="wrap">
          <h2 className="display h2 mb-12 text-center">WHAT DOES THE RESEARCH SAY?</h2>
          <div className="grid grid-cols-2 gap-x-10 gap-y-12 text-center md:gap-x-16">
            {METRICS.map((m) => (
              <div key={m.label}>
                <div className="stat-n">{m.value}</div>
                <div className="mono-label mt-2">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Then? Sessions Gallery */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <h2 className="display h2 mb-10 text-center">WHAT THEN?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {SESSION_SLOTS.map((slot) => (
              <figure key={slot.label} className="m-0">
                <div
                  className="flex aspect-[4/3] items-center justify-center border p-5 text-center"
                  style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
                >
                  <span className="mono-label faint">{slot.label}</span>
                </div>
                <figcaption className="mt-3 text-center text-sm opacity-70">
                  {slot.desc}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Have a Question? Final CTA */}
      <section className="section">
        <div className="wrap text-center">
          <h2 className="display h2 mb-8">HAVE A QUESTION?</h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/roadmap" className="btn btn--solid">
              TAKE THE LEAP OF FAITH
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
