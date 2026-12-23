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
  return (
    <footer className="footer no-print">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="D I S C R E E T home" style={{ display: 'inline-block' }}>
              <Logo size={120} />
            </Link>
            <div className="ink dim" style={{ fontSize: '.78rem', marginTop: 14 }}>from learner, by learners</div>
            <p className="em-serif" style={{ fontSize: 'clamp(1.15rem, 1.6vw, 1.45rem)', lineHeight: 1.35, marginTop: 14, maxWidth: 360 }}>
              Why keep seeking career advice when you already have a direction?
            </p>
            <div className="flex items-center flex-wrap" style={{ marginTop: 16 }}>
              <a href={`mailto:${contactEmail}`} className="ink hover-line" style={{ fontSize: '.82rem', display: 'inline-block' }}>{contactEmail}</a>
              <CopyEmail email={contactEmail} />
            </div>
            <div className="mono-label faint" style={{ marginTop: 8 }}>LOCAL IN KARACHI · ONLINE ACROSS PAKISTAN</div>
          </div>

          <div>
            <div className="mono-label faint" style={{ marginBottom: 10 }}>THE INDEX</div>
            <div className="grid grid-cols-2 gap-x-4">
              {pages.map((p) => (
                <Link key={p.path} to={p.path} className="footer-link">{p.n}, {p.label}</Link>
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
              <Link to="/partners-brands" className="footer-link">Partners & ecosystem</Link>
            </div>
            <div className="mono-label faint" style={{ marginTop: 18, marginBottom: 8 }}>OPERATING STATUS</div>
            <div className="flex items-center gap-2 ink" style={{ fontSize: '.72rem' }}>
              <span className="status-dot" style={{ width: 6, height: 6, background: 'var(--fg)', display: 'inline-block', borderRadius: 99 }} />
              ALREADY HERE
            </div>
          </div>
        </div>

        <div className="footer-connect">
          <div className="footer-connect-group">
            <span className="mono-label faint">EXPLORE</span>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {[
                ['Home', '/'],
                ['Mission', '/mission-vision-goal'],
                ['Heroes', '/heroes'],
                ['Mentors', '/mentors'],
                ['Projects', '/projects-impact'],
                ['Roadmap', '/roadmap'],
              ].map(([label, to]) => (
                <Link key={to} to={to} className="footer-mini" aria-current={pathname === to ? 'page' : undefined}>{label}</Link>
              ))}
              <a className="footer-mini" href="https://diocese-trees.github.io/discreet-documentation/" target="_blank" rel="noreferrer">Docs ↗</a>
              <a className="footer-mini" href="https://diocese-trees.github.io/discreet-resources/" target="_blank" rel="noreferrer">Resources ↗</a>
            </div>
          </div>

          <div className="footer-connect-group">
            <span className="mono-label faint">CONNECT</span>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.key]
                return s.href ? (
                  <a
                    key={s.key}
                    href={s.href}
                    className="soc-btn"
                    aria-label={s.label}
                    {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <Icon size={14} strokeWidth={1.6} />
                    <span>{s.label}</span>
                  </a>
                ) : (
                  <span key={s.key} className="soc-btn soc-btn--pending" aria-disabled="true" title={`${s.label}: link pending`}>
                    <Icon size={14} strokeWidth={1.6} />
                    <span>{s.label}</span>
                  </span>
                )
              })}
            </div>
          </div>
        </div>

        <div className="footer-credit">
          <span className="signature footer-signature" aria-label="Afshan Sohrab signature">Afshan</span>
          <p className="footer-credit-text">
            Design by <strong style={{ color: 'var(--fg)', fontWeight: 500 }}>Afshan Sohrab</strong> · Logo by <strong style={{ color: 'var(--fg)', fontWeight: 500 }}>Afshan Sohrab &amp; Noorie</strong>.
          </p>
        </div>

        <div className="footer-base">
          <span>© 2026 D I S C R E E T · FROM LEARNER, BY LEARNERS</span>
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            {legalDocs.map((d) => (
              <a key={d.label} href={d.href} target="_blank" rel="noreferrer" className="hover-line" title={`${d.label} (dormant draft)`}>
                {d.label}
              </a>
            ))}
          </span>
          <span>KARACHI · ONLINE PAKISTAN</span>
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