import { useId } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function InyoMark({ className = '', id }: { className?: string; id?: string }) {
  const uid = useId().replace(/[:]/g, '')
  const ticks = Array.from({ length: 48 })
  return (
    <svg viewBox="0 0 400 400" className={className} aria-label="In'yō, the Japanese yin and yang mark" role="img">
      <defs>
        <pattern id={`iy-dots-${uid}`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.1" cy="1.1" r="0.85" fill="var(--bg)" />
        </pattern>
        <clipPath id={`iy-clip-${uid}`}>
          <circle cx="200" cy="200" r="120" />
        </clipPath>
      </defs>

      {/* architectural orbit */}
      <circle cx="200" cy="200" r="196" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeDasharray="1 9" />
      <circle cx="200" cy="200" r="176" fill="none" stroke="currentColor" strokeOpacity="0.14" />
      <circle cx="200" cy="200" r="124" fill="none" stroke="currentColor" strokeOpacity="0.55" />

      {/* ticks */}
      <g stroke="currentColor" strokeOpacity="0.35">
        {ticks.map((_, i) => {
          const a = (i / ticks.length) * Math.PI * 2
          const outer = 196
          const inner = i % 4 === 0 ? 186 : 191
          return (
            <line
              key={i}
              x1={200 + Math.cos(a) * inner}
              y1={200 + Math.sin(a) * inner}
              x2={200 + Math.cos(a) * outer}
              y2={200 + Math.sin(a) * outer}
              strokeWidth={i % 4 === 0 ? 1.2 : 0.7}
            />
          )
        })}
      </g>

      {/* crosshair */}
      <g stroke="currentColor" strokeOpacity="0.25">
        <line x1="18" y1="200" x2="70" y2="200" />
        <line x1="330" y1="200" x2="382" y2="200" />
        <line x1="200" y1="18" x2="200" y2="62" />
        <line x1="200" y1="338" x2="200" y2="382" />
      </g>

      {/* taijitu core */}
      <g>
        <circle cx="200" cy="200" r="120" fill="currentColor" opacity="0.06" />
        <path
          d="M200 80 A120 120 0 0 1 200 320 A60 60 0 0 1 200 200 A60 60 0 0 0 200 80 Z"
          fill="currentColor"
        />
        <g clipPath={`url(#iy-clip-${uid})`}>
          <path
            d="M200 80 A120 120 0 0 1 200 320 A60 60 0 0 1 200 200 A60 60 0 0 0 200 80 Z"
            fill={`url(#iy-dots-${uid})`}
            opacity="0.5"
          />
        </g>
        <circle cx="200" cy="140" r="19" fill="var(--bg)" />
        <circle cx="200" cy="260" r="19" fill="currentColor" />
        <circle cx="200" cy="140" r="19" fill="none" stroke="currentColor" strokeOpacity="0.25" />
        <circle cx="200" cy="260" r="19" fill="none" stroke="var(--bg)" strokeOpacity="0.35" />
      </g>

      {/* kanji + annotation */}
      <text x="356" y="210" fontFamily="'Cormorant Garamond', serif" fontSize="20" fill="currentColor" opacity="0.55" textAnchor="middle">陰</text>
      <text x="44" y="210" fontFamily="'Cormorant Garamond', serif" fontSize="20" fill="currentColor" opacity="0.55" textAnchor="middle">陽</text>
      <text x="200" y="388" fontFamily="'IBM Plex Sans', system-ui, sans-serif" fontSize="7.4" letterSpacing="2.4" fill="currentColor" opacity="0.5" textAnchor="middle">IN’YŌ / DYNAMIC EQUILIBRIUM</text>
      {id ? <title>{id}</title> : null}
    </svg>
  )
}

export function Seal({ className = '' }: { className?: string }) {
  const uid = useId().replace(/[:]/g, '')
  return (
    <svg viewBox="0 0 300 300" className={className} role="img" aria-label="D I S C R E E T clasped-hands seal, designed by Afshan Sohrab">
      <defs>
        <pattern id={`sl-dots-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="currentColor" />
        </pattern>
        <clipPath id={`sl-clip-${uid}`}>
          <circle cx="150" cy="150" r="121" />
        </clipPath>
        <pattern id={`sl-wm-${uid}`} width="150" height="24" patternUnits="userSpaceOnUse">
          <text x="6" y="15" fontFamily="'Bebas Neue', sans-serif" fontSize="10" letterSpacing="2" fill="currentColor">DISCREET</text>
          <text x="82" y="15" fontFamily="'Bebas Neue', sans-serif" fontSize="10" letterSpacing="2" fill="currentColor">DISCREET</text>
        </pattern>
      </defs>

      <circle cx="150" cy="150" r="144" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="150" cy="150" r="136" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="150" cy="150" r="126" fill="none" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5" />

      <g clipPath={`url(#sl-clip-${uid})`}>
        <rect x="20" y="20" width="260" height="260" fill={`url(#sl-wm-${uid})`} opacity="0.05" />
        <circle cx="150" cy="150" r="116" fill={`url(#sl-dots-${uid})`} opacity="0.12" />
      </g>

      {/* clasped hands, geometric */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M48 193 L78 175" strokeWidth="5" />
        <path d="M57 205 L87 187" strokeWidth="5" />
        <path d="M252 193 L222 175" strokeWidth="5" />
        <path d="M243 205 L213 187" strokeWidth="5" />
        <rect x="82" y="144" width="54" height="44" rx="9" transform="rotate(-15 109 166)" fill={`url(#sl-dots-${uid})`} strokeWidth="2.6" />
        <rect x="164" y="144" width="54" height="44" rx="9" transform="rotate(15 191 166)" fill={`url(#sl-dots-${uid})`} strokeWidth="2.6" />
        <path d="M128 151 H172" strokeWidth="2.4" />
        <path d="M126 159 H174" strokeWidth="2.4" />
        <path d="M126 167 H174" strokeWidth="2.4" />
        <path d="M128 175 H172" strokeWidth="2.4" />
        <path d="M126 141 q12 -17 30 -10" strokeWidth="2.6" />
        <path d="M174 141 q-12 -17 -30 -10" strokeWidth="2.6" />
      </g>

      <text x="150" y="66" textAnchor="middle" fontFamily="'IBM Plex Sans', system-ui, sans-serif" fontSize="7" letterSpacing="2.3" fill="currentColor">FROM LEARNER, BY LEARNERS</text>
      <text x="150" y="226" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="30" letterSpacing="7" fill="currentColor">DISCREET</text>
      <line x1="96" y1="235" x2="204" y2="235" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.55" />
      <text x="150" y="254" textAnchor="middle" fontFamily="'IBM Plex Sans', system-ui, sans-serif" fontSize="6.4" letterSpacing="2" fill="currentColor" opacity="0.7">PEER SOLIDARITY · MENTORSHIP TRUST</text>
      <text x="212" y="278" textAnchor="end" fontFamily="'Pinyon Script', cursive" fontSize="19" fill="currentColor">Afshan</text>
      <text x="212" y="289" textAnchor="end" fontFamily="'Bebas Neue', sans-serif" fontSize="6.6" letterSpacing="1.8" fill="currentColor" opacity="0.8">DESIGNED BY</text>
      <text x="88" y="282" textAnchor="start" fontFamily="'IBM Plex Sans', system-ui, sans-serif" fontSize="5.6" letterSpacing="1.2" fill="currentColor" opacity="0.6">EST. KHI 2026</text>
    </svg>
  )
}

export function DashFlow() {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <svg ref={ref} viewBox="0 0 560 760" className="w-full h-auto" aria-label="WHO? to YOU to ?">
      <g stroke="currentColor" fill="none" strokeOpacity="0.22">
        <line x1="40" y1="90" x2="520" y2="90" />
        <line x1="40" y1="380" x2="520" y2="380" />
        <line x1="40" y1="640" x2="520" y2="640" />
      </g>

      <text x="280" y="58" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="56" fill="currentColor">WHO?</text>
      <circle cx="280" cy="80" r="3" fill="currentColor" />

      <motion.path
        d="M280 96 C198 170 198 246 266 314"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="5 7"
        initial={{ pathLength: 0, opacity: 0 } as any}
        animate={(inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }) as any}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <path d="M256 300 L268 316 L280 298" stroke="currentColor" strokeWidth="1.4" fill="none" />

      <text x="280" y="386" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="96" fill="currentColor">YOU</text>
      <text x="280" y="412" textAnchor="middle" fontFamily="'IBM Plex Sans', system-ui, sans-serif" fontSize="7" letterSpacing="2.6" fill="currentColor" opacity="0.55">THE MISSING VARIABLE</text>

      <motion.path
        d="M280 440 C362 506 362 574 294 626"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="5 7"
        initial={{ pathLength: 0, opacity: 0 } as any}
        animate={(inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }) as any}
        transition={{ delay: 0.35, duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="292" cy="628" r="4" fill="currentColor" />
      <text x="280" y="712" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="56" fill="currentColor">?</text>
      <text x="280" y="742" textAnchor="middle" fontFamily="'IBM Plex Sans', system-ui, sans-serif" fontSize="6.6" letterSpacing="2.4" fill="currentColor" opacity="0.5">MASTER OF WHAT?</text>
    </svg>
  )
}

export function Watermark({ text = 'DISCREET' }: { text?: string }) {
  return (
    <div className="watermark" aria-hidden>
      <svg width="100%" height="100%">
        <defs>
          <pattern id="wm-pattern" width="340" height="120" patternUnits="userSpaceOnUse">
            <text x="10" y="52" fontFamily="'Bebas Neue', sans-serif" fontSize="52" letterSpacing="4" fill="currentColor">D I S C R E E T</text>
            <text x="130" y="106" fontFamily="'Bebas Neue', sans-serif" fontSize="52" letterSpacing="4" fill="currentColor">D I S C R E E T</text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wm-pattern)" color="var(--fg)" />
      </svg>
    </div>
  )
}

export function Monogram({ initials, polarity, size = 120 }: { initials: string; polarity: { yin: number; yang: number; gray: number }; size?: number }) {
  const uid = useId().replace(/[:]/g, '')
  const dominant = polarity.yin >= polarity.yang && polarity.yin >= polarity.gray ? 'yin' : polarity.yang >= polarity.gray ? 'yang' : 'gray'
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden>
      <defs>
        <pattern id={`mg-dots-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="currentColor" />
        </pattern>
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.4" />
      <g stroke="currentColor" strokeOpacity="0.4">
        <line x1="60" y1="2" x2="60" y2="14" />
        <line x1="60" y1="106" x2="60" y2="118" />
        <line x1="2" y1="60" x2="14" y2="60" />
        <line x1="106" y1="60" x2="118" y2="60" />
      </g>
      {dominant === 'yin' ? (
        <path d="M60 16 A44 44 0 0 1 60 104 A22 22 0 0 1 60 60 A22 22 0 0 0 60 16 Z" fill="currentColor" opacity="0.9" />
      ) : dominant === 'yang' ? (
        <path d="M60 16 A44 44 0 0 0 60 104 A22 22 0 0 0 60 60 A22 22 0 0 1 60 16 Z" fill="currentColor" opacity="0.9" />
      ) : (
        <g>
          <path d="M60 16 A44 44 0 0 1 60 104 A22 22 0 0 1 60 60 A22 22 0 0 0 60 16 Z" fill="currentColor" opacity="0.35" />
          <path d="M60 16 A44 44 0 0 0 60 104 A22 22 0 0 0 60 60 A22 22 0 0 1 60 16 Z" fill="currentColor" opacity="0.1" />
        </g>
      )}
      <circle cx="60" cy="60" r="44" fill={`url(#mg-dots-${uid})`} opacity="0.18" />
      <text x="60" y="69" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="26" letterSpacing="1" fill="var(--bg)">{initials}</text>
    </svg>
  )
}

export function PolarityMeter({ polarity, compact = false }: { polarity: { yin: number; yang: number; gray: number }; compact?: boolean }) {
  const rows = [
    { k: 'YIN', v: polarity.yin, label: 'Form · Depth' },
    { k: 'YANG', v: polarity.yang, label: 'Action · Energy' },
    { k: 'GRAY', v: polarity.gray, label: 'Strategy · Law' },
  ]
  return (
    <div className={compact ? 'space-y-3' : 'space-y-5'}>
      {rows.map((r) => (
        <div key={r.k}>
          <div className="flex items-baseline justify-between gap-3" style={{ marginBottom: 6 }}>
            <span className="mono-label">{r.k} <span className="faint">/ {r.label}</span></span>
            <span className="ink" style={{ fontSize: '.7rem' }}>{r.v}%</span>
          </div>
          <div style={{ height: 3, background: 'var(--line-soft)', position: 'relative' }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${r.v}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: 'absolute', inset: '0 auto 0 0', background: 'var(--fg)', height: 3 }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}