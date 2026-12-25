import { useState } from 'react'
import { PageHead } from '../components/UI'

const GROUPS = [
  {
    title: 'Students who will invent',
    detail: 'Builders who want to ship original work instead of waiting for a syllabus to permit it.',
  },
  {
    title: 'Students who will test ideas',
    detail: 'Learners who treat classes, libraries, and late nights as real laboratories for feedback.',
  },
  {
    title: 'Industry experts studying in classrooms',
    detail: 'Practitioners who return to the room to sharpen fundamentals and challenge stale scripts.',
  },
  {
    title: 'Corporate leaders currently giving exams in universities',
    detail: 'Decision-makers who bridge boardroom reality with academic rigor in the same week.',
  },
]

const CAUTIONS = [
  'Do not enter expecting recycled career slides or guaranteed placement scripts.',
  'Bring a question you actually want to test, not a borrowed title.',
  'Every room runs on proof of work, honest critique, and ownership.',
]

export default function WhoIsItFor() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <>
      <PageHead
        title="WHO IS IT FOR."
        lede="Your arena could be a school, a community space, a park, a library, or a university."
      />

      {/* Arenas & 4 Expandable Blobs (no numbering) */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-2 items-start">
            {GROUPS.map((g, idx) => {
              const isOpen = openIdx === idx
              return (
                <button
                  key={g.title}
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="btn w-full cursor-pointer flex-col items-start p-7 text-left"
                  style={{
                    height: 'auto',
                    minHeight: 112,
                    borderColor: isOpen ? 'var(--fg)' : 'var(--line)',
                    background: 'var(--surface)',
                  }}
                >
                  <span
                    className="display block"
                    style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
                      lineHeight: 1.05,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {g.title}
                  </span>
                  {isOpen && (
                    <span className="mt-3 block text-sm leading-relaxed opacity-80">
                      {g.detail}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cautions */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="display h2 mb-6">CAUTIONS.</h2>
            <ul className="space-y-3 text-base leading-relaxed opacity-85">
              {CAUTIONS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Ongoing Projects Blob (?) */}
      <section className="section">
        <div className="wrap">
          <div
            className="mx-auto flex max-w-xl flex-col items-center justify-center border p-10 text-center"
            style={{
              borderColor: 'var(--line)',
              background: 'var(--surface)',
            }}
          >
            <span
              className="display leading-none"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(4rem, 10vw, 6.5rem)',
              }}
              aria-hidden="true"
            >
              ?
            </span>
            <h2 className="display mt-3 text-2xl tracking-[0.06em]">
              ON-GOING PROJECTS OF MY TEAM
            </h2>
            <p className="mt-2 max-w-md text-sm opacity-75">
              This space is reserved for live projects built by our team. Full interactive expansion coming in a future update.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
