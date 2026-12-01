import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X, Menu, ArrowUp } from 'lucide-react'
import { pages, contactEmail } from '../data/site'
import { team } from '../data/team'
import { ScrollProgress, EASE } from './UI'
import { Seal } from './Graphics'

type Mode = 'yin' | 'yang' | 'gray'

const PolarityContext = createContext<{ mode: Mode; setMode: (m: Mode) => void }>({ mode: 'yin', setMode: () => {} })
export const usePolarity = () => useContext(PolarityContext)

function PolarityProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>(() => {
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('discreet-mode') : null
    return stored === 'yang' || stored === 'gray' || stored === 'yin' ? stored : 'yin'
  })

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    window.localStorage.setItem('discreet-mode', mode)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', mode === 'yin' ? '#000000' : '#ffffff')
  }, [mode])

  const setMode = useCallback((m: Mode) => setModeState(m), [])
  const value = useMemo(() => ({ mode, setMode }), [mode, setMode])
  return <PolarityContext.Provider value={value}>{children}</PolarityContext.Provider>
}

const MODES: { key: Mode; label: string }[] = [
  { key: 'yin', label: 'YIN MODE — ink canvas' },
  { key: 'yang', label: 'YANG MODE — paper canvas' },
  { key: 'gray', label: 'GRAY EQUILIBRIUM — split sections' },
]

/* In'yō glyphs: yin reads as the dark disc, yang as the light disc,
   gray as the split disc — matching what each mode does to the page. */
const GLYPHS: Record<Mode, ReactNode> = {
  yin: (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.4" fill="#000" stroke="#8a8a8a" strokeWidth="1" />
      <circle cx="10" cy="10" r="2.2" fill="#fff" />
    </svg>
  ),
  yang: (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.4" fill="#fff" stroke="#8a8a8a" strokeWidth="1" />
      <circle cx="10" cy="10" r="2.2" fill="#000" />
    </svg>
  ),
  gray: (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.4" fill="#fff" stroke="#8a8a8a" strokeWidth="1" />
      <path d="M10 1.6 A8.4 8.4 0 0 0 10 18.4 Z" fill="#000" />
      <circle cx="6.6" cy="10" r="1.7" fill="#fff" />
      <circle cx="13.4" cy="10" r="1.7" fill="#000" />
    </svg>
  ),
}

function PolarityToggle({ className }: { className?: string }) {
  const { mode, setMode } = usePolarity()
  return (
    <div className={className ?? 'pol-toggle'} role="group" aria-label="Ambient polarity">
      {MODES.map((m) => (
        <button
          key={m.key}
          className="pol-swatch"
          data-active={mode === m.key}
          onClick={() => setMode(m.key)}
          title={m.label}
          aria-label={m.label}
          aria-pressed={mode === m.key}
        >
          {GLYPHS[m.key]}
        </button>
      ))}
    </div>
  )
}

function Nav({ onOpenIndex }: { onOpenIndex: () => void }) {
  const { pathname } = useLocation()
  const current = pages.find((p) => p.path === pathname)
  const member = pathname.startsWith('/team/') ? team.find((m) => pathname === `/team/${m.slug}`) : undefined
  const label = current ? `${current.n} / ${current.label} — ${current.desc}` : member ? `12 / TEAM — ${member.name}` : ''

  return (
    <header className="nav no-print">
      <div className="wrap--wide nav-inner">
        <Link to="/" className="nav-wordmark" aria-label="D I S C R E E T home">
          D <span>·</span> I <span>·</span> S <span>·</span> C <span>·</span> R <span>·</span> E <span>·</span> E <span>·</span> T
        </Link>

        <div className="nav-mid" aria-hidden>{label}</div>

        <div className="nav-right">
          <PolarityToggle />

          <Link to="/roadmap" className="nav-cta">
            Get your roadmap <ArrowRight size={13} strokeWidth={1.6} />
          </Link>

          <button className="icon-btn" onClick={onOpenIndex} aria-label="Open index">
            <Menu size={17} strokeWidth={1.5} />
            <span className="nav-menu-label">INDEX</span>
          </button>
        </div>
      </div>

      <Link to="/roadmap" className="nav-cta-bar no-print">
        Get your roadmap <ArrowRight size={14} strokeWidth={1.6} />
      </Link>
    </header>
  )
}

function IndexDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { pathname } = useLocation()
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="drawer-index no-print"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <div className="wrap" style={{ paddingTop: 26, paddingBottom: 46 }}>
            <div className="flex flex-wrap items-center justify-between gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBottom: 16 }}>
              <span className="mono-label">INDEX / 01—12 <span className="faint">· D I S C R E E T</span></span>
              <div className="flex items-center gap-5">
                <PolarityToggle className="pol-toggle drawer-pol" />
                <button className="icon-btn" onClick={onClose} aria-label="Close index">
                  <X size={17} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              {pages.map((p, i) => (
                <Link
                  key={p.path}
                  to={p.path}
                  className="idx-row"
                  onClick={onClose}
                  aria-current={pathname === p.path ? 'page' : undefined}
                  style={pathname === p.path ? { color: 'var(--fg)' } : undefined}
                >
                  <span className="idx-n">{p.n}</span>
                  <motion.span
                    className="idx-title"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.5, ease: EASE }}
                  >
                    {p.label}
                    {pathname === p.path ? <span className="ink" style={{ fontSize: '.62rem', letterSpacing: '.1em', marginLeft: 16, verticalAlign: 'middle', color: 'var(--dim)' }}>● YOU ARE HERE</span> : null}
                  </motion.span>
                  <span className="idx-desc">{p.desc}</span>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-end justify-between gap-6" style={{ marginTop: 34 }}>
              <div>
                <div className="mono-label faint">DIRECT LINE</div>
                <a href={`mailto:${contactEmail}`} className="ink hover-line" style={{ fontSize: '.9rem', display: 'inline-block', marginTop: 6 }}>{contactEmail}</a>
              </div>
              <Link to="/roadmap" onClick={onClose} className="btn btn--solid">
                Generate your roadmap <ArrowRight size={15} strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function Footer() {
  return (
    <footer className="footer no-print">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="wordmark-split" style={{ fontSize: 'clamp(2.4rem, 4vw, 3.4rem)' }}>
              DISCRE<br />ET<span className="wm-rule" />
            </div>
            <div className="ink dim" style={{ fontSize: '.78rem', marginTop: 14 }}>from learner, by learners</div>
            <p className="em-serif" style={{ fontSize: 'clamp(1.15rem, 1.6vw, 1.45rem)', lineHeight: 1.35, marginTop: 14, maxWidth: 360 }}>
              Why keep seeking career advice when you already have a direction.
            </p>
            <a href={`mailto:${contactEmail}`} className="ink hover-line" style={{ fontSize: '.82rem', display: 'inline-block', marginTop: 16 }}>{contactEmail}</a>
            <div className="mono-label faint" style={{ marginTop: 8 }}>KARACHI · SINDH · PK — & LIVE ONLINE CHAPTERS</div>
          </div>

          <div>
            <div className="mono-label faint" style={{ marginBottom: 10 }}>THE INDEX</div>
            <div className="grid grid-cols-2 gap-x-4">
              {pages.map((p) => (
                <Link key={p.path} to={p.path} className="footer-link">{p.n} — {p.label}</Link>
              ))}
            </div>
          </div>

          <div>
            <div className="mono-label faint" style={{ marginBottom: 10 }}>THE COUNCIL</div>
            <div className="grid">
              <Link to="/master-of-gray" className="footer-link">Master of Gray</Link>
              <Link to="/master-of-yin" className="footer-link">Master of Yin</Link>
              <Link to="/master-of-yang" className="footer-link">Master of Yang</Link>
              <Link to="/mentors" className="footer-link">The Mentors Council</Link>
              <Link to="/team" className="footer-link">The Collective — 28 names</Link>
              <Link to="/partners-brands" className="footer-link">Partners & ecosystem</Link>
            </div>
            <div className="mono-label faint" style={{ marginTop: 18, marginBottom: 8 }}>OPERATING STATUS</div>
            <div className="flex items-center gap-2 ink" style={{ fontSize: '.72rem' }}>
              <span style={{ width: 6, height: 6, background: 'var(--fg)', display: 'inline-block', borderRadius: 99 }} />
              ALREADY HERE
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--line)', paddingBlock: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
          <div className="mono-label faint">THE OPEN FILES</div>
          <div className="flex items-center gap-x-6 gap-y-2 flex-wrap">
            <a className="footer-link" href="https://diocese-trees.github.io/discreet-documentation/" target="_blank" rel="noreferrer">DOCUMENTATION ↗</a>
            <a className="footer-link" href="https://diocese-trees.github.io/discreet-resources/" target="_blank" rel="noreferrer">RESOURCES ↗</a>
            <a className="footer-link" href="https://github.com/Diocese-trees/discreet" target="_blank" rel="noreferrer">SOURCE / GITHUB ↗</a>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--line)', paddingBlock: 'clamp(24px,3vw,36px)', display: 'grid', gap: 24, gridTemplateColumns: 'auto 1fr auto', alignItems: 'center' }}>
          <Seal className="w-[86px] h-[86px] shrink-0" />
          <div>
            <div className="mono-label faint">VISUAL IDENTITY & BRAND ARCHITECTURE</div>
            <div className="display" style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2rem)', marginTop: 4 }}>AFSHAN SOHRAB — MASTER OF YIN</div>
            <p className="dim" style={{ fontSize: '.78rem', marginTop: 4, maxWidth: 560 }}>
              Every mark, typeface pairing, banner and mockup is 100% human-crafted. Attribution stays on every artifact.
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="signature">Afshan</div>
            <div className="mono-label faint">DESIGNED BY</div>
          </div>
        </div>

        <div className="footer-base">
          <span>© 2026 D I S C R E E T — FROM LEARNER, BY LEARNERS</span>
          <span>UNLEARN. ADD LESS. SUBTRACT MORE.</span>
          <span>DESIGNED BY AFSHAN SOHRAB</span>
        </div>
      </div>
    </footer>
  )
}

function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let raf = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let cx = x
    let cy = y
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY }
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      const active = !!t.closest('a, button, .member-card, .opt-card, .plate')
      if (ref.current) ref.current.style.width = active ? '26px' : '10px'
      if (ref.current) ref.current.style.height = active ? '26px' : '10px'
    }
    const loop = () => {
      cx += (x - cx) * 0.22
      cy += (y - cy) * 0.22
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseover', over, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      cancelAnimationFrame(raf)
    }
  }, [])
  return <div className="cursor-dot no-print" ref={ref} aria-hidden />
}

function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function BackTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
      {show ? (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="icon-btn no-print"
          style={{ position: 'fixed', right: 18, bottom: 18, zIndex: 60, background: 'var(--bg)' }}
          aria-label="Back to top"
        >
          <ArrowUp size={15} strokeWidth={1.5} />
        </motion.button>
      ) : null}
    </AnimatePresence>
  )
}

export default function Layout() {
  const [indexOpen, setIndexOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setIndexOpen(false) }, [pathname])

  return (
    <PolarityProvider>
      <ScrollReset />
      <ScrollProgress />
      <div className="grain" aria-hidden />
      <Cursor />
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav onOpenIndex={() => setIndexOpen(true)} />
      <IndexDrawer open={indexOpen} onClose={() => setIndexOpen(false)} />
      <div className="shell">
        <main className="page" id="main">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              className="route"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
      <BackTop />
    </PolarityProvider>
  )
}