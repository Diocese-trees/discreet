import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { InyoMark } from '../components/Graphics'
import { pages } from '../data/site'
import { Logo } from '../components/Logo'

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', paddingTop: 'clamp(50px,8vw,100px)' }}>
      <div className="wrap">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16 items-center">
          <div>
            <div style={{ marginBottom: 20 }}><Logo size={78} /></div>
            <span className="mono-label faint">ERROR / 404 · NO SUCH ROOM</span>
            <h1 className="display" style={{ fontSize: 'clamp(3.4rem,10vw,9rem)', marginTop: 18, lineHeight: .8 }}>
              WRONG<br />DOOR<span className="outline-fg">.</span>
            </h1>
            <p className="lede" style={{ marginTop: 20, maxWidth: 460 }}>
              There is no page at this address, only twelve rooms, and a name behind each one. The index below is the full map.
            </p>
            <div className="flex flex-wrap gap-3" style={{ marginTop: 24 }}>
              <Link to="/" className="btn btn--solid"><ArrowLeft size={15} strokeWidth={1.6} /> RETURN HOME</Link>
              <Link to="/roadmap" className="btn">GET YOUR ROADMAP <ArrowRight size={15} strokeWidth={1.6} /></Link>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1" style={{ marginTop: 30, maxWidth: 520 }}>
              {pages.map((p) => (
                <Link key={p.path} to={p.path} className="footer-link">{p.n}, {p.label}</Link>
              ))}
            </div>
          </div>
          <div style={{ maxWidth: 340, marginInline: 'auto', width: '100%' }}>
            <InyoMark className="w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}