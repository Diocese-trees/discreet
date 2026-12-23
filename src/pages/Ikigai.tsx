import { useState } from 'react'
import { Printer } from 'lucide-react'
import { PageHead } from '../components/UI'

const PILLARS = [
  { key: 'love', label: '01 / WHAT YOU LOVE', prompt: 'What work makes you lose track of time even when nobody is watching?' },
  { key: 'good', label: '02 / WHAT YOU ARE GOOD AT', prompt: 'Which skill do people already ask you for help with?' },
  { key: 'need', label: '03 / WHAT THE WORLD NEEDS', prompt: 'Which concrete problem in Karachi or online Pakistan frustrates you most?' },
  { key: 'paid', label: '04 / WHAT YOU CAN BE PAID FOR', prompt: 'What real output would a team, client, or community fund today?' },
] as const

export default function Ikigai() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const current = PILLARS[step]

  return (
    <>
      <PageHead
        n="14"
        kicker="ZERO-DATA INSTRUMENT / IKIGAI"
        title="IKIGAI."
        lede="Four honest pillars. Stored only in your browser. Print it and finish it by hand if you prefer paper."
        ghost="DIRECTION OVER ADVICE."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="flex flex-wrap gap-2" style={{ marginBottom: 24 }}>
            {PILLARS.map((p, i) => (
              <button
                key={p.key}
                type="button"
                className="chip"
                data-active={step === i}
                onClick={() => setStep(i)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div style={{ border: '1px solid var(--line)', background: 'var(--surface)', padding: 'clamp(24px, 4vw, 40px)' }}>
            <div className="mono-label faint">{current.label}</div>
            <h2 className="display" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginTop: 10 }}>
              {current.prompt}
            </h2>
            <textarea
              value={answers[current.key] ?? ''}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [current.key]: e.target.value }))}
              rows={5}
              placeholder="Write plainly. No one else sees this..."
              style={{
                width: '100%',
                marginTop: 18,
                padding: 14,
                border: '1px solid var(--line)',
                background: 'var(--bg)',
                color: 'var(--fg)',
                fontSize: '0.98rem',
                lineHeight: 1.6,
              }}
            />

            <div className="flex flex-wrap items-center justify-between gap-3" style={{ marginTop: 20 }}>
              <div className="flex gap-2">
                <button type="button" className="btn btn--sm" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
                  PREV
                </button>
                <button type="button" className="btn btn--sm btn--solid" disabled={step === PILLARS.length - 1} onClick={() => setStep((s) => Math.min(PILLARS.length - 1, s + 1))}>
                  NEXT
                </button>
              </div>
              <button type="button" className="btn btn--sm" onClick={() => window.print()}>
                <Printer size={14} strokeWidth={1.6} /> PRINT WORKSHEET
              </button>
            </div>
          </div>

          <div style={{ marginTop: 28, border: '1px dashed var(--line)', padding: 20 }}>
            <div className="mono-label faint">RESERVED MEDIA SLOT</div>
            <p className="dim" style={{ fontSize: '.88rem', margin: '6px 0 0' }}>
              Recorded Ikigai video explainer series will be placed here in a future release.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
