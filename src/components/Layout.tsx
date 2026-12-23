import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X, Menu, ArrowUp, Search, Instagram, Linkedin, Youtube, Github, Mail } from 'lucide-react'
import { pages, contactEmail, socials, legalDocs } from '../data/site'
import { applyMeta, PAGE_META } from '../lib/meta'
import { EASE, CopyEmail } from './UI'
import { Logo } from './Logo'
import { CommandPalette, useCommandPalette } from './CommandPalette'

type Mode = 'yin' | 'yang' | 'gray'

const PolarityContext = createContext<{ mode: Mode; setMode: (m: Mode) => void }>({ mode: 'yin', setMode: () => {} })
export const usePolarity = () => useContext(PolarityContext)

function PolarityProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>(() => {
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('discreet-mode') : null
    return stored === 'yang' || stored === 'gray' || stored === 'yin' ? stored : 'yang'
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
  { key: 'yin', label: 'YIN MODE, ink canvas' },
  { key: 'yang', label: 'YANG MODE, paper canvas' },
  { key: 'gray', label: 'GRAY EQUILIBRIUM, split sections' },
]

/* In'yō glyphs: yin reads as the dark disc, yang as the light disc,
   gray as the split disc, matching what each mode does to the page. */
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

function Nav({ onOpenIndex, onOpenSearch }: { onOpenIndex: () => void; onOpenSearch: () => void }) {
  const { pathname } = useLocation()
  const current = pages.find((p) => p.path === pathname)
  const label = current ? `${current.n} / ${current.label}: ${current.desc}` : ''

  return (
    <header className="nav no-print">
      <div className="wrap--wide nav-inner">
        <Link to="/" className="nav-wordmark" aria-label="D I S C R E E T home">
          <Logo size={34} word={false} className="logo--mark" />
          DISCREET
        </Link>

        <div className="nav-mid" aria-hidden>{label}</div>

        <div className="nav-right">
          <PolarityToggle />

          <button className="icon-btn nav-search" onClick={onOpenSearch} aria-label="Search the site (Command K)" title="Search · ⌘K">
            <Search size={15} strokeWidth={1.6} />
            <span className="nav-search-hint">K</span>
          </button>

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
              <span className="mono-label">INDEX / 01 to 12 <span className="faint">· D I S C R E E T</span></span>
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
                <div className="flex items-center flex-wrap" style={{ marginTop: 6 }}>
                  <a href={`mailto:${contactEmail}`} className="ink hover-line" style={{ fontSize: '.9rem', display: 'inline-block' }}>{contactEmail}</a>
                  <CopyEmail email={contactEmail} />
                </div>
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

const SOCIAL_ICONS = {
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
  github: Github,
  email: Mail,
} as const

function Footer() {
  const { pathname } = useLocation()
  const primaryLinks = [
    ['Main', '/'],
    ['What is DISCREET', '/why-discreet'],
    ['When', '/projects-impact'],
    ['Contact', '/partners-brands'],
    ['Thank You', '/thank-you'],
  ]
  return (
    <footer className="footer no-print" style={{ paddingTop: 'clamp(40px, 5vw, 64px)' }}>
      <div className="wrap">
        {/* Row 1: Quiet primary navigation */}
        <div
          className="flex flex-wrap items-center justify-between gap-6"
          style={{ borderBottom: '1px solid var(--line)', paddingBottom: 24 }}
        >
          <Link to="/" aria-label="D I S C R E E T home" style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <Logo size={42} />
            <span className="display" style={{ fontSize: '1.25rem', letterSpacing: '.06em' }}>D I S C R E E T</span>
          </Link>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
            {primaryLinks.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                className="footer-mini"
                aria-current={pathname === to ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Row 2: Policies & Logo Credits */}
        <div
          className="flex flex-wrap items-center justify-between gap-6"
          style={{ paddingBlock: 24 }}
        >
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalDocs.map((d) => (
              <a
                key={d.label}
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mono-label faint hover-line"
                title={`${d.label} (dormant draft)`}
              >
                {d.label}
              </a>
            ))}
            <a
              href="https://github.com/Diocese-trees/discreet/blob/main/docs/HEROES_BREAKDOWN.md"
              target="_blank"
              rel="noopener noreferrer"
              className="mono-label faint hover-line"
            >
              Heroes Policy
            </a>
            <a
              href="https://github.com/Diocese-trees/discreet/blob/main/docs/OMISSIONS_POLICY.md"
              target="_blank"
              rel="noopener noreferrer"
              className="mono-label faint hover-line"
            >
              Omissions Policy
            </a>
          </div>

          <p className="footer-credit-text" style={{ margin: 0 }}>
            With gratitude to <strong style={{ color: 'var(--fg)', fontWeight: 600 }}>Afshan Sohrab</strong> (Master of Yin) &amp; <strong style={{ color: 'var(--fg)', fontWeight: 600 }}>Noorie</strong> for the official marks.
          </p>
        </div>
      </div>
    </footer>
  )
}

function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    applyMeta(pathname)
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
  const { open: searchOpen, setOpen: setSearchOpen } = useCommandPalette()
  const { pathname } = useLocation()
  const [announcement, setAnnouncement] = useState('')
  const firstRoute = useRef(true)

  useEffect(() => { setIndexOpen(false) }, [pathname])

  useEffect(() => {
    if (firstRoute.current) { firstRoute.current = false; return }
    const meta = PAGE_META[pathname]
    setAnnouncement(
      meta ? `${meta.title.replace(/ · D I S C R E E T$/, '')}. Page loaded.` : 'Page not found. The index is the full map.',
    )
  }, [pathname])

  return (
    <PolarityProvider>
      <ScrollReset />
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</div>
      <Nav onOpenIndex={() => setIndexOpen(true)} onOpenSearch={() => setSearchOpen(true)} />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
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