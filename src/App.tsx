import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Layout from './components/Layout'

/* Each room ships as its own chunk: a first visit downloads the shell,
   the route it lands on, and nothing else. */
const Home = lazy(() => import('./pages/Home'))
const Why = lazy(() => import('./pages/Why'))
const Mission = lazy(() => import('./pages/Mission'))
const WhoIsItFor = lazy(() => import('./pages/WhoIsItFor'))
const Heroes = lazy(() => import('./pages/Heroes'))
const MasterGray = lazy(() => import('./pages/MasterGray'))
const MasterYin = lazy(() => import('./pages/MasterYin'))
const MasterYang = lazy(() => import('./pages/MasterYang'))
const Mentors = lazy(() => import('./pages/Mentors'))
const MentorsUncommitted = lazy(() => import('./pages/MentorsUncommitted'))
const ThankYou = lazy(() => import('./pages/ThankYou'))
const Ikigai = lazy(() => import('./pages/Ikigai'))
const Notepad = lazy(() => import('./pages/Notepad'))
const Docs = lazy(() => import('./pages/Docs'))
const Partners = lazy(() => import('./pages/Partners'))
const Brands = lazy(() => import('./pages/Brands'))
const Contact = lazy(() => import('./pages/Contact'))
const Projects = lazy(() => import('./pages/Projects'))
const Roadmap = lazy(() => import('./pages/Roadmap'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RoutePending() {
  return (
    <div
      className="route-pending fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3"
      role="status"
      aria-live="polite"
      style={{
        background: '#09090b',
        color: '#f4f1ea',
        animation: 'discreetBeatBg 1.4s ease forwards',
      }}
    >
      <style>{`
        @keyframes discreetBeatBg {
          0%, 32% { background: #09090b; color: #f4f1ea; transform: translateY(0); }
          50% { background: #f4f1ea; color: #09090b; transform: translateY(0); }
          68% { background: var(--bg); color: var(--fg); transform: translateY(0); }
          100% { background: var(--bg); color: var(--fg); transform: translateY(-100%); }
        }
        @keyframes discreetGlitch {
          0%, 30%, 72%, 100% { transform: translate(0); opacity: 1; }
          38% { transform: translate(-3px, 1px); opacity: 0.85; }
          46% { transform: translate(3px, -1px); opacity: 0.95; }
          54% { transform: translate(-2px, -1px); opacity: 0.8; }
          62% { transform: translate(2px, 1px); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .discreet-glitch-word, .route-pending { animation: none !important; }
        }
      `}</style>
      <span
        className="discreet-glitch-word text-5xl md:text-6xl tracking-[0.28em]"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          animation: 'discreetGlitch 1.4s ease both',
        }}
      >
        D I S C R E E T
      </span>
      <span
        className="mono-label text-[10px] tracking-[0.22em] opacity-60"
        style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
      >
        UNLEARN · ADD LESS · SUBTRACT MORE
      </span>
    </div>
  )
}

function isHomePath(): boolean {
  const path = window.location.pathname
  const hash = window.location.hash
  if (hash && hash !== '#' && hash !== '#/') return false
  return path === '/' || path === '' || path.endsWith('/index.html')
}

function SubRoutePending() {
  return (
    <div
      className="flex min-h-screen items-center justify-center"
      role="status"
      aria-live="polite"
      style={{ background: 'var(--bg)', color: 'var(--fg)' }}
    >
      <svg
        viewBox="0 0 120 120"
        width="64"
        height="64"
        aria-label="Loading"
        style={{ animation: 'spin 1.8s linear infinite' }}
      >
        <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M60 6 A54 54 0 0 1 60 114 A27 27 0 0 1 60 60 A27 27 0 0 0 60 6 Z" fill="currentColor" />
        <circle cx="60" cy="33" r="7" fill="currentColor" />
        <circle cx="60" cy="87" r="7" fill="var(--bg)" />
      </svg>
    </div>
  )
}

export default function App() {
  const onHome = isHomePath()
  const [booting, setBooting] = useState(() => {
    try {
      return onHome && sessionStorage.getItem('discreet-boot-seen') !== '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!booting) return
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem('discreet-boot-seen', '1')
      } catch {
        // ignore storage errors
      }
      setBooting(false)
    }, 1420)
    return () => window.clearTimeout(timer)
  }, [booting])

  if (booting) return onHome ? <RoutePending /> : <SubRoutePending />

  return (
    <MotionConfig reducedMotion="user">
    <Suspense fallback={<RoutePending />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/why-discreet" element={<Why />} />
          <Route path="/mission-vision-goal" element={<Mission />} />
          <Route path="/who-is-it-for" element={<WhoIsItFor />} />
          <Route path="/heroes" element={<Heroes />} />
          <Route path="/master-of-gray" element={<MasterGray />} />
          <Route path="/master-of-yin" element={<MasterYin />} />
          <Route path="/master-of-yang" element={<MasterYang />} />
          <Route path="/mentors" element={<Mentors />} />
          <Route path="/mentors/uncommitted" element={<MentorsUncommitted />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/partners-brands" element={<Partners />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects-impact" element={<Projects />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/ikigai" element={<Ikigai />} />
          <Route path="/you" element={<Notepad />} />
          <Route path="/notepad" element={<Notepad />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/docs/:slug" element={<Docs />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
    </MotionConfig>
  )
}
