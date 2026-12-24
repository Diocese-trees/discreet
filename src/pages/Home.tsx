import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ArrowLink, Marquee, MaskLine, Reveal, SectionHead, EASE } from '../components/UI'
import { Logo } from '../components/Logo'
import { usePolarity } from '../components/Layout'

const arenaLinks = [
  { n: '01', label: 'Schools', to: '/who-is-it-for' },
  { n: '02', label: 'Colleges', to: '/who-is-it-for' },
  { n: '03', label: 'Online', to: '/who-is-it-for' },
  { n: '04', label: 'Projects', to: '/who-is-it-for' },
]

export default function Home() {
  const { mode } = usePolarity()
  const [stripMoving, setStripMoving] = useState(true)

  return (
    <>
      <section className="hero">
        <div className="wrap" style={{ width: '100%' }}>
          <div className="flex items-center justify-between gap-4" style={{ marginBottom: 'clamp(22px, 4vw, 40px)' }}>
            <span className="mono-label">A CAREER-BUILDING INITIATIVE <span className="faint">· KARACHI / ONLINE PAKISTAN</span></span>
            <span className="mono-label faint hidden sm:block">FILE 01 / 15</span>
          </div>

          <div className="hero-grid">
            <div>
              <div style={{ marginBottom: 'clamp(18px, 2.4vw, 28px)' }}>
                <Logo size={72} />
              </div>
              <motion.h1
                className="wordmark-split"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE }}
                aria-label="DISCREET"
              >
                DISCREET
              </motion.h1>

              <div style={{ marginTop: 'clamp(22px, 3vw, 34px)', maxWidth: 580 }}>
                <div className="ink" style={{ fontSize: 'clamp(.95rem, 1.3vw, 1.15rem)', letterSpacing: '.05em' }}>
                  from learner, by learners
                </div>
                <p className="em-serif" style={{ fontSize: 'clamp(1.2rem, 1.8vw, 1.6rem)', lineHeight: 1.35, marginTop: 12, color: 'var(--muted)' }}>
                  Why keep seeking career advice when you already have a direction?
                </p>
                <p className="lede" style={{ marginTop: 20, maxWidth: 500 }}>
                  A practical, zero-fluff initiative across <strong style={{ color: 'var(--fg)', fontWeight: 500 }}>schools, colleges, online spaces and ongoing projects</strong>.
                  No borrowed scripts. No lecture theatre. Direction, proof of work, and a room that expects you to build.
                </p>

                <div className="flex flex-wrap gap-3" style={{ marginTop: 28 }}>
                  <ArrowLink to="/what" solid>Find your hidden talent</ArrowLink>
                  <ArrowLink to="/how">Get your ikigai</ArrowLink>
                </div>
              </div>
            </div>

            <div className="hero-emblem flex items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, rotate: -90, scale: 0.9 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.9 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  aria-label="Yin and Yang emblem"
                >
                  {mode === 'yang' ? (
                    <svg viewBox="0 0 120 120" className="w-full h-full max-w-[260px]" aria-hidden="true">
                      <circle cx="60" cy="60" r="54" fill="#f4f1ea" stroke="#1a1918" strokeWidth="2.5" strokeDasharray="4 2" />
                      <path d="M60 6 A54 54 0 0 1 60 114 A27 27 0 0 1 60 60 A27 27 0 0 0 60 6 Z" fill="#1a1918" />
                      <circle cx="60" cy="33" r="8" fill="#1a1918" />
                      <circle cx="60" cy="87" r="8" fill="#f59e0b" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 120 120" className="w-full h-full max-w-[260px]" aria-hidden="true">
                      <circle cx="60" cy="60" r="54" fill="#09090b" stroke="#e4e4e7" strokeWidth="1.5" />
                      <path d="M60 6 A54 54 0 0 1 60 114 A27 27 0 0 1 60 60 A27 27 0 0 0 60 6 Z" fill="#e4e4e7" />
                      <circle cx="60" cy="33" r="7" fill="#e4e4e7" />
                      <circle cx="60" cy="87" r="7" fill="#09090b" />
                    </svg>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6" style={{ marginTop: 'clamp(34px, 5vw, 64px)', borderTop: '1px solid var(--line)', paddingTop: 18 }}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-3">
              {arenaLinks.map((a) => (
                <Link key={a.n} to={a.to} className="group flex items-baseline gap-2">
                  <span className="mono-label faint">{a.n}</span>
                  <span className="display" style={{ fontSize: '1.05rem', letterSpacing: '.06em' }}>{a.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <SectionHead
              index="00"
              label="THE METHOD"
              title={<>MADNESS,<br />WITH A METHOD.</>}
              aside="Three doors, in order. Walk them from one to three and the whole initiative explains itself."
            />
          </div>

          <div style={{ maxWidth: 820 }}>
            <blockquote style={{ margin: 0, paddingLeft: 18, borderLeft: '1px solid var(--line)' }}>
              <p className="em-serif" style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.8rem)', lineHeight: 1.4, margin: 0 }}>
                “One must imagine Sisyphus happy.”
              </p>
              <footer className="mono-label faint" style={{ marginTop: 10 }}>- Albert Camus, The Myth of Sisyphus</footer>
            </blockquote>
            <p className="lede" style={{ marginTop: 20, maxWidth: '64ch' }}>
              <strong>Master of Gray:</strong> Showing up to push the work forward every day, without needing guaranteed applause, is the entire method.
            </p>
          </div>
        </div>
      </section>

      <div style={{ position: 'relative' }}>
        {mode === 'yang' && (
          <div className="wrap flex justify-end" style={{ paddingBottom: 8 }}>
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => setStripMoving((v) => !v)}
              aria-pressed={stripMoving}
            >
              {stripMoving ? 'STATIC' : 'MOVING'}
            </button>
          </div>
        )}
        <div style={stripMoving ? undefined : { opacity: 0.9, pointerEvents: 'none' }}>
          <Marquee
            items={[
              'FROM LEARNER, BY LEARNERS',
              'UNLEARN. UNLEARN. UNLEARN.',
              'ADD LESS. SUBTRACT MORE.',
              <em key="u">one and done, yet timeless</em>,
              'WHO? ⇢ YOU ⇢ ?',
            ]}
          />
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16">
            <div>
              <span className="mono-label">01 / WHAT IS D I S C R E E T</span>
              <h2 className="display h2" style={{ marginTop: 18 }}>
                <MaskLine>NOT A LECTURE.</MaskLine>
                <MaskLine delay={0.08}>A <span className="em-serif" style={{ textTransform: 'none', letterSpacing: 0 }}>practice</span>.</MaskLine>
              </h2>

              <div className="prose-body" style={{ marginTop: 24, maxWidth: 520 }}>
                <p>
                  <strong>D I S C R E E T</strong> is a peer-driven career-building initiative operating out of Karachi and extending nationwide through live online rooms. It exists for the learner who is tired of collecting advice and ready to make one decision.
                </p>
                <p>
                  We work in the rooms that make people honest, a public library table, a park circle, a live online room at 10pm. No malls. No incubation theatre. No lecture hall where the speaker leaves before the questions arrive.
                </p>
                <p>
                  The model borrows the <strong>Unus Annus</strong> ethos: <strong>one and done, yet timeless</strong>. Cohorts are finite and urgent, delivered once with full conviction, and anyone who could not join is always allowed to step back in when they are ready.
                </p>
              </div>

              <div className="flex flex-wrap gap-3" style={{ marginTop: 26 }}>
                <ArrowLink to="/mission-vision-goal">Read the mandate</ArrowLink>
                <ArrowLink to="/mentors">Meet the mentors</ArrowLink>
              </div>
            </div>

            <div>
              <div className="grid grid-cols-3" style={{ borderLeft: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
                {[
                  { k: 'ZERO', v: 'STARTING CAPITAL' },
                  { k: '08+', v: 'PARTNERS SECURED' },
                  { k: '06', v: 'CAMPUSES LINKED' },
                ].map((s) => (
                  <div key={s.v} style={{ padding: '14px 12px', borderRight: '1px solid var(--line)', borderTop: '1px solid var(--line)' }}>
                    <div className="display" style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2rem)' }}>{s.k}</div>
                    <div className="mono-label faint" style={{ marginTop: 4 }}>{s.v}</div>
                  </div>
                ))}
              </div>

              <Reveal delay={0.1}>
                <p className="em-serif" style={{ fontSize: 'clamp(1.1rem, 1.5vw, 1.3rem)', lineHeight: 1.42, marginTop: 20, color: 'var(--muted)' }}>
                  “One and done, yet timeless.” A cohort ends. The direction does not.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <span className="mono-label faint">02 / WHAT MAKES D I S C R E E T A REALITY</span>
          <h2 className="display h2" style={{ marginTop: 14 }}>
            CONSISTENCY<br />WITHOUT <span className="outline-fg">ATTACHMENT</span>.
          </h2>
          <blockquote style={{ margin: '28px 0 0', paddingLeft: 18, borderLeft: '1px solid var(--line)' }}>
            <p className="em-serif" style={{ fontSize: 'clamp(1.25rem, 2vw, 1.65rem)', lineHeight: 1.45, margin: 0 }}>
              “A jug fills drop by drop. Do not rush the outcome; stay faithful to the work in front of you.”
            </p>
            <footer className="mono-label faint" style={{ marginTop: 10 }}>- Siddhartha Buddha</footer>
          </blockquote>
          <p className="lede" style={{ marginTop: 22, maxWidth: '64ch' }}>
            <strong>Master of Gray:</strong> D I S C R E E T does not chase viral moments or applause. It becomes real through small, unglamorous repetitions held in quiet rooms until the proof speaks for itself.
          </p>
        </div>
      </section>

      <section className="section" style={{ padding: 0 }}>
        <div className="relative" style={{ minHeight: 'min(88vh, 760px)', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#000', color: '#fff' }}>
          <div className="wrap relative" style={{ paddingBlock: 'clamp(60px,9vw,120px)' }}>
            <span className="mono-label" style={{ color: '#9e9e9e' }}>THE CORE THESIS / UNLEARN</span>
            <h2 className="display" style={{ fontSize: 'clamp(2.4rem, 5.4vw, 5.4rem)', marginTop: 20, maxWidth: 1000 }}>
              YOUR LIFE DOESN’T CHANGE WHEN YOU LEARN SOMETHING NEW.
              IT CHANGES WHEN YOU <span className="outline-fg" style={{ WebkitTextStrokeColor: '#fff' }}>UNLEARN</span> SOMETHING OLD.
            </h2>
            <div className="grid lg:grid-cols-[1fr_0.7fr] gap-8 items-end" style={{ marginTop: 28 }}>
              <p className="ink" style={{ fontSize: '.84rem', lineHeight: 1.75, color: '#c4c4c4', maxWidth: 560 }}>
                The new information lands on top of existing beliefs. If the old belief is wrong, the new information gets rejected. Unlearning is the prerequisite that nobody teaches.
              </p>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link to="/why-discreet" className="btn" style={{ borderColor: 'rgba(255,255,255,.3)', color: '#fff' }}>
                  READ THE DOCTRINE <ArrowRight size={15} strokeWidth={1.6} />
                </Link>
              </div>
            </div>
            <div className="mono-label" style={{ color: '#8a8a8a', marginTop: 26 }}>DOCTRINE 001 / 12 NOV 2026 · ADD LESS. SUBTRACT MORE.</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            index="03"
            label="THE PREREQUISITES"
            title={<>TWO THINGS<br />BEFORE ANYTHING.</>}
            aside="Like installing an app, a learner needs free storage and a working library. Skipping this step is why new information keeps getting rejected."
          />

          <div className="split-diagram">
            <div>
              <div className="flex items-baseline justify-between">
                <span className="mono-label" style={{ opacity: .55 }}>01 / STORAGE · YIN</span>
                <span className="mono-label" style={{ opacity: .55 }}>INTERNAL</span>
              </div>
              <div className="sd-num" style={{ marginTop: 20 }}>CLEAR THE<br />CACHE.</div>
              <p style={{ fontSize: '.9rem', lineHeight: 1.6, marginTop: 16, opacity: .78, maxWidth: 380 }}>
                Your ability to process, evaluate and critically think about any talking point delivered by yourself, a teacher or a mentor. Strip the inherited noise first.
              </p>
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <span className="mono-label">02 / BASIC LIBRARY · YANG</span>
                <span className="mono-label faint">EXECUTION</span>
              </div>
              <div className="sd-num" style={{ marginTop: 20 }}>INSTALL THE<br />ADD-ONS.</div>
              <p className="dim" style={{ fontSize: '.9rem', lineHeight: 1.6, marginTop: 16, maxWidth: 380 }}>
                Just like DirectX for games or a core library for software: master the foundational tools and workflows that let you build and add immediate value.
              </p>
              <Link to="/why-discreet" className="btn btn--sm" style={{ marginTop: 20 }}>THE FULL FRAMEWORK</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center' }}>
        <div className="wrap">
          <div className="mx-auto" style={{ maxWidth: 640 }}>
            <Reveal>
              <div className="mono-label faint">THE EQUATION</div>
              <div className="display" style={{ fontSize: 'clamp(2.2rem, 5vw, 4.4rem)', marginTop: 14 }}>
                WHO? <span className="em-serif" style={{ textTransform: 'none', fontSize: '.7em' }}>→</span> YOU <span className="em-serif" style={{ textTransform: 'none', fontSize: '.7em' }}>→</span> ?
              </div>
              <p className="em-serif" style={{ fontSize: 'clamp(1.25rem, 2vw, 1.7rem)', lineHeight: 1.4, marginTop: 18, color: 'var(--muted)' }}>
                Strong ideas do more than fill a page. They create a feeling, start a conversation, and stay with people long after the message ends. You are the missing variable of this equation.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}