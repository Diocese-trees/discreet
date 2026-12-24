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
const Projects = lazy(() => import('./pages/Projects'))
const Roadmap = lazy(() => import('./pages/Roadmap'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RoutePending() {
  return (
    <div
      className="route-pending flex min-h-screen flex-col items-center justify-center gap-3"
      role="status"
      aria-live="polite"
      style={{ animation: 'discreetThemeFlash 0.55s steps(2, end) infinite' }}
    >
      <style>{`
        @keyframes discreetGlitch {
          0%, 100% { transform: translate(0); opacity: 1; }
          20% { transform: translate(-2px, 1px); opacity: 0.85; }
          40% { transform: translate(2px, -1px); opacity: 1; }
          60% { transform: translate(-1px, -1px); opacity: 0.78; }
          80% { transform: translate(1px, 1px); opacity: 0.92; }
        }
        @keyframes discreetThemeFlash {
          0%, 100% { background: var(--bg); color: var(--fg); }
          50% { background: var(--fg); color: var(--bg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .discreet-glitch-word, .route-pending { animation: none !important; }
        }
      `}</style>
      <span
        className="discreet-glitch-word text-5xl tracking-[0.28em]"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          animation: 'discreetGlitch 0.28s infinite',
        }}
      >
        D I S C R E E T
      </span>
      <span className="mono-label faint text-[10px] tracking-[0.2em]">LOADING FILE</span>
    </div>
  )
}

export default function App() {
  const [booting, setBooting] = useState(() => {
    try {
      return sessionStorage.getItem('discreet-boot-seen') !== '1'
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
    }, 1300)
    return () => window.clearTimeout(timer)
  }, [booting])

  if (booting) return <RoutePending />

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
          <Route path="/partners-brands" element={<Partners />} />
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
