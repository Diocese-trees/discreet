import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X, Menu, ArrowUp, Sun, Moon, Volume2, VolumeX, Instagram, Linkedin, Youtube, Github, Mail } from 'lucide-react'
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
    try {
      const stored = typeof window !== 'undefined' ? window.localStorage.getItem('discreet-mode') : null
      return stored === 'yang' || stored === 'gray' || stored === 'yin' ? stored : 'yang'
    } catch {
      return 'yang'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    try {
      window.localStorage.setItem('discreet-mode', mode)
    } catch {}
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', mode === 'yin' ? '#09090b' : '#f4f1ea')
  }, [mode])

  const setMode = useCallback((m: Mode) => setModeState(m), [])
  const value = useMemo(() => ({ mode, setMode }), [mode, setMode])
  return <PolarityContext.Provider value={value}>{children}</PolarityContext.Provider>
}

const MODES: { key: Mode; label: string }[] = [
  { key: 'yang', label: 'Light vintage mode' },
  { key: 'yin', label: 'Dark modern mode' },
]

const GLYPHS: Record<Mode, ReactNode> = {
  yin: <Moon size={22} strokeWidth={1.6} aria-hidden="true" />,
  yang: <Sun size={22} strokeWidth={1.6} aria-hidden="true" />,
  gray: null,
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

function Nav({ onOpenIndex }: { onOpenIndex: () => void; onOpenSearch?: () => void }) {
  const { pathname } = useLocation()
  const current = pages.find((p) => p.path === pathname)
  const label = current ? current.label : ''
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [soundOn, setSoundOn] = useState<boolean>(() => {
    try { return window.localStorage.getItem('discreet-sound') === 'on' } catch { return false }
  })
  const toggleSound = async () => {
    const next = !soundOn
    setSoundOn(next)
    try { window.localStorage.setItem('discreet-sound', next ? 'on' : 'off') } catch {}
    const el = audioRef.current
    if (!el) return
    if (!next) {
      el.pause()
      return
    }
    try {
      if (!el.src) {
        const res = await fetch('/api/audio')
        const data = (await res.json()) as { tracks?: { url?: string | null }[] }
        const firstUrl = data.tracks?.find((t) => Boolean(t.url))?.url
        if (!firstUrl) return
        el.src = firstUrl
      }
      await el.play()
    } catch {}
  }

  return (
    <header className="nav no-print">
      <audio ref={audioRef} loop preload="none" aria-hidden="true" />
      <div className="wrap--wide nav-inner">
        <Link to="/" className="nav-wordmark" aria-label="D I S C R E E T home">
          <Logo size={46} word={false} className="logo--mark" />
          DISCREET
        </Link>

        <div className="nav-mid" aria-hidden>{label}</div>

        <div className="nav-right">
          <PolarityToggle />

          <button
            type="button"
            className="icon-btn"
            onClick={toggleSound}
            aria-label="Toggle ambient sound"
            aria-pressed={soundOn}
            title={soundOn ? 'Ambient sound on' : 'Ambient sound off'}
          >
            {soundOn ? <Volume2 size={18} strokeWidth={1.6} /> : <VolumeX size={18} strokeWidth={1.6} />}
          </button>

          <Link to="/roadmap" className="nav-cta hidden md:inline-flex">
            Get your roadmap <ArrowRight size={13} strokeWidth={1.6} />
          </Link>

          <button className="icon-btn" onClick={onOpenIndex} aria-label="Open index">
            <Menu size={18} strokeWidth={1.5} />
            <span className="nav-menu-label">INDEX</span>
          </button>
        </div>
      </div>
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
    ['Home', '/'],
    ['What?', '/why-discreet'],
    ['When?', '/projects-impact'],
    ['Your Notes', '/notepad'],
    ['Meet Us!', '/mentors'],
    ['Dial US!', '/contact'],
    ['Thankyou', '/thank-you'],
  ]
  const corePolicies = legalDocs.filter((d) =>
    /privacy|terms/i.test(d.label)
  )
  return (
    <footer className="footer footer-opposing no-print" style={{ paddingTop: 'clamp(44px, 5vw, 68px)' }}>
      <div className="wrap">
        {/* Row 1: Enlarged mark, wordmark & primary navigation */}
        <div
          className="flex flex-wrap items-center justify-between gap-6"
          style={{ borderBottom: '1px solid var(--footer-line)', paddingBottom: 26 }}
        >
          <Link to="/" aria-label="D I S C R E E T home" style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
            <Logo size={68} />
            <span className="display" style={{ fontSize: '1.55rem', letterSpacing: '.12em', lineHeight: 1 }}>D I S C R E E T</span>
          </Link>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
            {primaryLinks.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                className="footer-mini"
                aria-current={pathname === to ? 'page' : undefined}
                target={to === '/notepad' ? '_blank' : undefined}
                rel={to === '/notepad' ? 'noopener noreferrer' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Row 2: Gratitude line above policy links */}
        <div style={{ paddingBlock: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <p className="footer-credit-text" style={{ margin: 0, color: 'var(--footer-muted)' }}>
            With gratitude to{' '}
            <strong className="display" style={{ color: 'var(--footer-fg)', fontSize: '1.08em', letterSpacing: '.04em', fontWeight: 400 }}>
              Afshan Sohrab
            </strong>{' '}
            (Master of Yin) &amp;{' '}
            <strong className="display" style={{ color: 'var(--footer-fg)', fontSize: '1.08em', letterSpacing: '.04em', fontWeight: 400 }}>
              Noorie
            </strong>{' '}
            for the official marks.
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/docs" className="mono-label hover-line" style={{ color: 'var(--footer-muted)' }}>
              Documents
            </Link>
            {corePolicies.map((d) => (
              <a
                key={d.label}
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mono-label hover-line"
                style={{ color: 'var(--footer-muted)' }}
                title={`${d.label} (dormant draft)`}
              >
                {d.label}
              </a>
            ))}
            {pathname === '/heroes' ? (
              <a
                href="https://github.com/Diocese-trees/discreet/blob/main/docs/OMISSIONS_POLICY.md"
                target="_blank"
                rel="noopener noreferrer"
                className="mono-label hover-line"
                style={{ color: 'var(--footer-muted)' }}
              >
                Omissions Policy
              </a>
            ) : null}
          </div>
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