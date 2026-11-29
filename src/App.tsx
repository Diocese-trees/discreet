import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Why from './pages/Why'
import Mission from './pages/Mission'
import WhoIsItFor from './pages/WhoIsItFor'
import MasterGray from './pages/MasterGray'
import MasterYin from './pages/MasterYin'
import MasterYang from './pages/MasterYang'
import Mentors from './pages/Mentors'
import Partners from './pages/Partners'
import Projects from './pages/Projects'
import Roadmap from './pages/Roadmap'
import Team from './pages/Team'
import MemberPage from './pages/MemberPage'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/why-discreet" element={<Why />} />
        <Route path="/mission-vision-goal" element={<Mission />} />
        <Route path="/who-is-it-for" element={<WhoIsItFor />} />
        <Route path="/master-of-gray" element={<MasterGray />} />
        <Route path="/master-of-yin" element={<MasterYin />} />
        <Route path="/master-of-yang" element={<MasterYang />} />
        <Route path="/mentors" element={<Mentors />} />
        <Route path="/partners-brands" element={<Partners />} />
        <Route path="/projects-impact" element={<Projects />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/team" element={<Team />} />
        <Route path="/team/:slug" element={<MemberPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}