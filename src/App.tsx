import { lazy, Suspense } from 'react'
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
    <div className="route-pending" role="status" aria-live="polite">
      <span className="mono-label faint">LOADING FILE</span>
    </div>
  )
}

export default function App() {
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
