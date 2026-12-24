import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Printer, RotateCcw } from 'lucide-react'
import { usePolarity } from '../components/Layout'

const STORAGE_KEY = 'discreet-ikigai-v2'
const PALETTE_KEY = 'discreet-ikigai-palette'

interface Palette {
  id: string
  name: string
  colors: [string, string, string, string]
}

const PALETTES: Palette[] = [
  { id: 'ink', name: 'Archival Ink', colors: ['#71717a', '#52525b', '#a1a1aa', '#3f3f46'] },
  { id: 'moss', name: 'Moss & Clay', colors: ['#4d7c5f', '#789b7e', '#d98a6c', '#b86b52'] },
  { id: 'indigo', name: 'Indigo & Sand', colors: ['#3b5998', '#64748b', '#c2a878', '#8c7853'] },
  { id: 'ember', name: 'Ember & Charcoal', colors: ['#d97706', '#b45309', '#78716c', '#44403c'] },
]

interface Answers {
  energy: string
  skill: string
  need: string
  sustain: string
}

const STEPS: { key: keyof Answers; label: string; prompt: string; hint: string }[] = [
  {
    key: 'energy',
    label: 'WHAT GIVES YOU ENERGY',
    prompt: 'What work makes you lose track of time even when nobody is watching?',
    hint: 'Name one or two real activities, not vague ideals.',
  },
  {
    key: 'skill',
    label: 'WHAT YOU DO WELL',
    prompt: 'What problem do people already trust you to untangle or build?',
    hint: 'Look at past proof, not grades or titles.',
  },
  {
    key: 'need',
    label: 'WHAT YOUR ROOM NEEDS',
    prompt: 'What friction around you in Karachi or online deserves a simpler fix?',
    hint: 'Keep it concrete and close enough to act on this month.',
  },
  {
    key: 'sustain',
    label: 'WHAT SUSTAINS YOU',
    prompt: 'How could this work earn dignity, trust, or income without selling out?',
    hint: 'A sustainable craft lasts longer than a hype cycle.',
  },
]

function loadAnswers(): Answers {
  const empty: Answers = { energy: '', skill: '', need: '', sustain: '' }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return empty
    return {
      energy: typeof parsed.energy === 'string' ? parsed.energy : '',
      skill: typeof parsed.skill === 'string' ? parsed.skill : '',
      need: typeof parsed.need === 'string' ? parsed.need : '',
      sustain: typeof parsed.sustain === 'string' ? parsed.sustain : '',
    }
  } catch {
    return empty
  }
}

function IkigaiSvg({
  answers,
  activeKey,
  palette,
}: {
  answers: Answers
  activeKey: keyof Answers | null
  palette: Palette
}) {
  const keys: (keyof Answers)[] = ['energy', 'skill', 'need', 'sustain']
  const colorFor = (k: keyof Answers) => palette.colors[keys.indexOf(k)]
  const fillOpacityFor = (k: keyof Answers) =>
    activeKey === k ? 0.34 : answers[k].trim() ? 0.22 : 0.12
  const strokeFor = (k: keyof Answers) => (activeKey === k ? 'var(--fg)' : colorFor(k))

  return (
    <svg viewBox="0 0 360 360" className="mx-auto w-full max-w-[560px]" aria-label="Ikigai Venn diagram">
      <circle cx="180" cy="126" r="82" fill={colorFor('energy')} fillOpacity={fillOpacityFor('energy')} stroke={strokeFor('energy')} strokeWidth={activeKey === 'energy' ? 2 : 1.5} style={{ transition: 'fill 0.3s ease, fill-opacity 0.3s ease, stroke 0.3s ease' }} />
      <circle cx="126" cy="180" r="82" fill={colorFor('skill')} fillOpacity={fillOpacityFor('skill')} stroke={strokeFor('skill')} strokeWidth={activeKey === 'skill' ? 2 : 1.5} style={{ transition: 'fill 0.3s ease, fill-opacity 0.3s ease, stroke 0.3s ease' }} />
      <circle cx="234" cy="180" r="82" fill={colorFor('need')} fillOpacity={fillOpacityFor('need')} stroke={strokeFor('need')} strokeWidth={activeKey === 'need' ? 2 : 1.5} style={{ transition: 'fill 0.3s ease, fill-opacity 0.3s ease, stroke 0.3s ease' }} />
      <circle cx="180" cy="234" r="82" fill={colorFor('sustain')} fillOpacity={fillOpacityFor('sustain')} stroke={strokeFor('sustain')} strokeWidth={activeKey === 'sustain' ? 2 : 1.5} style={{ transition: 'fill 0.3s ease, fill-opacity 0.3s ease, stroke 0.3s ease' }} />

      <text x="180" y="76" textAnchor="middle" fill="var(--fg)" fontSize="9" fontFamily="'IBM Plex Sans', sans-serif" letterSpacing="1.4">ENERGY</text>
      <text x="72" y="183" textAnchor="middle" fill="var(--fg)" fontSize="9" fontFamily="'IBM Plex Sans', sans-serif" letterSpacing="1.4">SKILL</text>
      <text x="288" y="183" textAnchor="middle" fill="var(--fg)" fontSize="9" fontFamily="'IBM Plex Sans', sans-serif" letterSpacing="1.4">NEED</text>
      <text x="180" y="294" textAnchor="middle" fill="var(--fg)" fontSize="9" fontFamily="'IBM Plex Sans', sans-serif" letterSpacing="1.4">SUSTAIN</text>

      <text x="180" y="184" textAnchor="middle" fill="var(--fg)" fontSize="14" fontFamily="'Bebas Neue', sans-serif" letterSpacing="2">IKIGAI</text>
    </svg>
  )
}

export default function Ikigai() {
  const { mode } = usePolarity()
  const [doorsOpen, setDoorsOpen] = useState(false)
  const worksheetPdf =
    mode === 'yin'
      ? '/worksheets/discreet-ikigai-worksheet-moon.pdf'
      : '/worksheets/discreet-ikigai-worksheet-sun.pdf'
  const altWorksheetPdf =
    mode === 'yin'
      ? '/worksheets/discreet-ikigai-worksheet-sun.pdf'
      : '/worksheets/discreet-ikigai-worksheet-moon.pdf'
  const [view, setView] = useState<'choice' | 'tbd' | 'actual'>('choice')
  const [activeStep, setActiveStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>(loadAnswers)
  const [paletteId, setPaletteId] = useState<string>(() => {
    try {
      return localStorage.getItem(PALETTE_KEY) || 'moss'
    } catch {
      return 'moss'
    }
  })

  const palette = PALETTES.find((p) => p.id === paletteId) || PALETTES[1]

  useEffect(() => {
    try {
      localStorage.setItem(PALETTE_KEY, paletteId)
    } catch {
      // ignore
    }
  }, [paletteId])

  useEffect(() => {
    if (doorsOpen) return
    const t = window.setTimeout(() => setDoorsOpen(true), 450)
    return () => window.clearTimeout(t)
  }, [doorsOpen])

  const replayIntro = () => {
    setDoorsOpen(false)
  }

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
    } catch {
      // ignore storage errors
    }
  }, [answers])

  const step = STEPS[activeStep]

  return (
    <section
      className="relative min-h-[calc(100vh-72px)] w-full overflow-hidden"
      style={{ background: 'var(--bg)', color: 'var(--fg)' }}
    >
      {/* Door-opening entrance animation with centered Venn seam */}
      <AnimatePresence>
        {!doorsOpen && (
          <div className="pointer-events-none fixed inset-0 z-50 flex" aria-hidden="true">
            <motion.div
              className="h-full w-1/2 border-r"
              style={{ background: 'var(--fg)', borderColor: 'var(--bg)' }}
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="h-full w-1/2 border-l"
              style={{ background: 'var(--fg)', borderColor: 'var(--bg)' }}
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center gap-3"
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <svg viewBox="0 0 120 120" width="84" height="84" fill="none" stroke="var(--bg)" strokeWidth="1.5">
                <circle cx="60" cy="42" r="26" />
                <circle cx="42" cy="60" r="26" />
                <circle cx="78" cy="60" r="26" />
                <circle cx="60" cy="78" r="26" />
              </svg>
              <span
                className="text-2xl tracking-[0.28em]"
                style={{ color: 'var(--bg)', fontFamily: "'Bebas Neue', sans-serif" }}
              >
                IKIGAI
              </span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="wrap py-16 md:py-24">
        <div className="mb-6 flex justify-end">
          <button
            type="button"
            onClick={replayIntro}
            className="btn btn--sm cursor-pointer"
            title="Replay door intro"
            aria-label="Replay door intro"
          >
            <RotateCcw size={13} strokeWidth={1.6} /> REPLAY
          </button>
        </div>
        {view === 'choice' && (
          <div className="mx-auto max-w-2xl text-center">
            <h1
              className="display"
              style={{ fontSize: 'clamp(3rem, 7vw, 5.2rem)', lineHeight: 0.95, marginBottom: 14 }}
            >
              IKIGAI.
            </h1>
            <p className="lede mx-auto mb-10" style={{ maxWidth: 460 }}>
              Choose your path. Everything runs privately inside your browser.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button type="button" className="btn cursor-pointer" onClick={() => setView('tbd')}>
                MASTER OF GRAY&apos;S VARIANT
              </button>
              <button type="button" className="btn btn--solid cursor-pointer" onClick={() => setView('actual')}>
                ACTUAL VERSION
              </button>
            </div>
          </div>
        )}

        {view === 'tbd' && (
          <div className="mx-auto max-w-xl border p-10 text-center" style={{ borderColor: 'var(--line)' }}>
            <h2 className="display text-4xl tracking-[0.06em]">MASTER OF GRAY&apos;S VARIANT</h2>
            <p className="mono-label faint mt-3">STATUS: TBD</p>
            <p className="lede mx-auto mt-4">
              Reserved for the custom D I S C R E E T edition currently in drafting.
            </p>
            <button type="button" className="btn mt-8 cursor-pointer" onClick={() => setView('choice')}>
              <ArrowLeft size={14} strokeWidth={1.6} /> BACK
            </button>
          </div>
        )}

        {view === 'actual' && (
          <div>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <button type="button" className="btn btn--sm cursor-pointer" onClick={() => setView('choice')}>
                <ArrowLeft size={14} strokeWidth={1.6} /> BACK
              </button>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={worksheetPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--sm"
                >
                  <Printer size={14} strokeWidth={1.6} /> PRINT WORKSHEET ({mode === 'yin' ? 'MOON' : 'SUN'})
                </a>
                <a
                  href={altWorksheetPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label faint"
                  style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}
                >
                  {mode === 'yin' ? 'SUN PDF' : 'MOON PDF'}
                </a>
              </div>
            </div>

            <div className="mx-auto flex max-w-4xl flex-col items-center gap-12">
              <div className="w-full">
                <IkigaiSvg answers={answers} activeKey={step.key} palette={palette} />
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2" aria-label="Color mood picker">
                  {PALETTES.map((p) => {
                    const selected = p.id === palette.id
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPaletteId(p.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-[10px] uppercase tracking-[0.1em]"
                        style={{
                          borderColor: selected ? 'var(--fg)' : 'var(--line)',
                          fontFamily: "'IBM Plex Sans', sans-serif",
                          opacity: selected ? 1 : 0.72,
                        }}
                      >
                        <span className="flex gap-0.5" aria-hidden="true">
                          {p.colors.slice(0, 2).map((c) => (
                            <span key={c} style={{ width: 8, height: 8, background: c, display: 'inline-block' }} />
                          ))}
                        </span>
                        {p.name}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="w-full max-w-3xl border p-6 md:p-10" style={{ borderColor: 'var(--line)' }}>
                <div className="mb-6 flex flex-wrap justify-center gap-2">
                  {STEPS.map((s, idx) => (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className="btn btn--sm cursor-pointer"
                      style={{
                        borderColor: idx === activeStep ? 'var(--fg)' : 'var(--line)',
                        opacity: idx === activeStep ? 1 : 0.65,
                      }}
                    >
                      0{idx + 1} · {s.key.toUpperCase()}
                    </button>
                  ))}
                </div>
                <span className="mono-label faint">STEP 0{activeStep + 1} / 04 · {step.label}</span>
                <h2 className="display mt-2 text-3xl leading-tight tracking-[0.04em]">
                  {step.prompt}
                </h2>
                <p className="mt-2 text-sm opacity-70">{step.hint}</p>
                <textarea
                  rows={6}
                  value={answers[step.key]}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [step.key]: e.target.value }))}
                  placeholder="Write plainly..."
                  aria-label={step.label}
                  className="mt-5 w-full resize-y border bg-transparent p-3 text-sm outline-none"
                  style={{ borderColor: 'var(--line)', color: 'var(--fg)' }}
                />
                <div className="mt-5 flex justify-between">
                  <button
                    type="button"
                    className="btn btn--sm cursor-pointer"
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep((i) => Math.max(0, i - 1))}
                  >
                    PREVIOUS
                  </button>
                  <button
                    type="button"
                    className="btn btn--sm cursor-pointer"
                    disabled={activeStep === STEPS.length - 1}
                    onClick={() => setActiveStep((i) => Math.min(STEPS.length - 1, i + 1))}
                  >
                    NEXT
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
