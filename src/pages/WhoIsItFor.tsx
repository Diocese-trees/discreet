import { useEffect, useState, type PointerEvent } from 'react'
import { PageHead } from '../components/UI'

type ArenaKey = 'school' | 'community' | 'colosseum' | 'library' | 'university'

const arenaOptions: { key: ArenaKey; label: string; note: string }[] = [
  { key: 'school', label: 'School', note: 'Early direction before the myth hardens.' },
  { key: 'community', label: 'Community Center', note: 'Local rooms where real conversations begin.' },
  { key: 'colosseum', label: 'Colosseum', note: 'Open arenas for debate, testing, and presence.' },
  { key: 'library', label: 'Library', note: 'Quiet focus for deep reading and thinking.' },
  { key: 'university', label: 'University', note: 'Bridging theory, exams, and real execution.' },
]

function ArenaSvg({ kind }: { kind: ArenaKey }) {
  const stroke = 'currentColor'
  const common = {
    viewBox: '0 0 320 220',
    role: 'img',
    'aria-label': `3D isometric illustration of a ${kind}`,
    style: { width: '100%', maxWidth: 420, height: 'auto', display: 'block', marginInline: 'auto' },
  } as const

  if (kind === 'school') {
    return (
      <svg {...common}>
        <g fill="none" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round">
          <polygon points="160,192 46,138 160,84 274,138" fill="var(--fg)" fillOpacity="0.06" />
          <polygon points="82,130 160,92 238,130 160,168" fill="var(--bg)" />
          <polygon points="82,130 160,168 160,118 82,80" fill="var(--fg)" fillOpacity="0.09" />
          <polygon points="238,130 160,168 160,118 238,80" fill="var(--fg)" fillOpacity="0.04" />
          <polygon points="82,80 160,42 238,80 160,118" fill="var(--bg)" />
          <polygon points="134,54 160,26 186,54 160,68" fill="var(--fg)" fillOpacity="0.14" />
          <line x1="160" y1="26" x2="160" y2="10" />
          <polygon points="160,10 182,16 160,22" fill="var(--fg)" fillOpacity="0.85" />
          <polygon points="148,162 148,138 160,144 160,168" fill="var(--fg)" fillOpacity="0.2" />
          <line x1="100" y1="106" x2="100" y2="122" />
          <line x1="122" y1="117" x2="122" y2="133" />
          <line x1="198" y1="117" x2="198" y2="133" />
          <line x1="220" y1="106" x2="220" y2="122" />
        </g>
      </svg>
    )
  }

  if (kind === 'community') {
    return (
      <svg {...common}>
        <g fill="none" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round">
          <ellipse cx="160" cy="166" rx="112" ry="40" fill="var(--fg)" fillOpacity="0.06" />
          <polygon points="74,142 160,102 246,142 160,182" fill="var(--bg)" />
          <path d="M90,136 L90,94 Q160,34 230,94 L230,136" fill="var(--fg)" fillOpacity="0.07" />
          <ellipse cx="160" cy="96" rx="70" ry="26" fill="var(--bg)" />
          <path d="M126,158 Q160,136 194,158" fill="var(--fg)" fillOpacity="0.14" />
          <circle cx="116" cy="116" r="6" fill="var(--fg)" fillOpacity="0.2" />
          <circle cx="204" cy="116" r="6" fill="var(--fg)" fillOpacity="0.2" />
          <line x1="160" y1="62" x2="160" y2="122" strokeDasharray="3 4" opacity="0.55" />
        </g>
      </svg>
    )
  }

  if (kind === 'colosseum') {
    return (
      <svg {...common}>
        <g fill="none" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round">
          <ellipse cx="160" cy="156" rx="114" ry="42" fill="var(--fg)" fillOpacity="0.07" />
          <path d="M46,156 L46,104 A114,42 0 0,0 274,104 L274,156" fill="var(--fg)" fillOpacity="0.05" />
          <ellipse cx="160" cy="104" rx="114" ry="42" fill="var(--bg)" />
          <ellipse cx="160" cy="104" rx="82" ry="28" fill="var(--fg)" fillOpacity="0.09" />
          <ellipse cx="160" cy="118" rx="64" ry="20" fill="var(--bg)" />
          <path d="M74,132 v18 a10,10 0 0,0 20,0 v-18" opacity="0.7" />
          <path d="M108,144 v18 a10,10 0 0,0 20,0 v-18" opacity="0.7" />
          <path d="M150,148 v18 a10,10 0 0,0 20,0 v-18" opacity="0.7" />
          <path d="M192,144 v18 a10,10 0 0,0 20,0 v-18" opacity="0.7" />
          <path d="M226,132 v18 a10,10 0 0,0 20,0 v-18" opacity="0.7" />
          <path d="M46,104 L46,84 A114,42 0 0,0 218,120" opacity="0.85" />
        </g>
      </svg>
    )
  }

  if (kind === 'library') {
    return (
      <svg {...common}>
        <g fill="none" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round">
          <polygon points="160,192 48,140 160,88 272,140" fill="var(--fg)" fillOpacity="0.06" />
          <polygon points="78,136 160,96 242,136 160,176" fill="var(--bg)" />
          <polygon points="78,136 160,176 160,106 78,66" fill="var(--fg)" fillOpacity="0.08" />
          <polygon points="242,136 160,176 160,106 242,66" fill="var(--fg)" fillOpacity="0.04" />
          <polygon points="72,64 160,24 248,64 160,104" fill="var(--bg)" />
          <polygon points="88,64 160,32 232,64 160,96" fill="var(--fg)" fillOpacity="0.1" />
          {[96, 114, 132, 150].map((x, i) => (
            <line key={x} x1={x} y1={86 + i * 9} x2={x} y2={138 + i * 9} />
          ))}
          {[170, 188, 206, 224].map((x, i) => (
            <line key={x} x1={x} y1={154 - i * 9} x2={x} y2={102 - i * 9} />
          ))}
        </g>
      </svg>
    )
  }

  return (
    <svg {...common}>
      <g fill="none" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round">
        <polygon points="160,194 42,138 160,82 278,138" fill="var(--fg)" fillOpacity="0.06" />
        <polygon points="74,132 160,90 246,132 160,174" fill="var(--bg)" />
        <polygon points="74,132 160,174 160,126 74,84" fill="var(--fg)" fillOpacity="0.09" />
        <polygon points="246,132 160,174 160,126 246,84" fill="var(--fg)" fillOpacity="0.04" />
        <polygon points="74,84 160,42 246,84 160,126" fill="var(--bg)" />
        <path d="M126,76 L160,40 L194,76 Z" fill="var(--fg)" fillOpacity="0.12" />
        <circle cx="160" cy="40" r="14" fill="var(--bg)" />
        <line x1="160" y1="26" x2="160" y2="12" />
        <polygon points="104,148 104,114 114,119 114,153" fill="var(--fg)" fillOpacity="0.15" />
        <polygon points="134,162 134,128 144,133 144,167" fill="var(--fg)" fillOpacity="0.15" />
        <polygon points="176,167 176,133 186,128 186,162" fill="var(--fg)" fillOpacity="0.09" />
        <polygon points="206,153 206,119 216,114 216,148" fill="var(--fg)" fillOpacity="0.09" />
      </g>
    </svg>
  )
}

const benefits = [
  'Students who will invent',
  'Students who will test ideas',
  'Industry experts studying in classrooms',
  'Corporate leaders currently giving exams in universities',
]

const studentFrames = [
  { id: 'newton', name: 'Isaac Newton', line: 'Newton was once a student.', label: 'FRAME 01' },
  { id: 'einstein', name: 'Albert Einstein', line: 'Einstein was once a student.', label: 'FRAME 02' },
  { id: 'jinnah', name: 'Muhammad Ali Jinnah', line: 'Muhammad Ali Jinnah was once a student.', label: 'FRAME 03' },
  { id: 'you', name: 'You?', line: 'Every builder starts as a student.', label: 'FRAME 04' },
]

function MovableFrame({
  name,
  line,
  label,
}: {
  name: string
  line: string
  label: string
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 })
  const [active, setActive] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: Number((-py * 14).toFixed(2)),
      ry: Number((px * 14).toFixed(2)),
      tx: Number((px * 10).toFixed(1)),
      ty: Number((py * 10).toFixed(1)),
    })
  }

  function onLeave() {
    setActive(false)
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 })
  }

  return (
    <div style={{ perspective: 900 }}>
      <div
        onPointerEnter={() => setActive(true)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          border: '1px solid var(--line)',
          background: 'var(--bg)',
          padding: 18,
          borderRadius: 'var(--radius, 0px)',
          transform: `translate3d(${tilt.tx}px, ${tilt.ty}px, ${active ? 18 : 0}px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: active
            ? 'transform 0.08s ease-out, box-shadow 0.25s ease'
            : 'transform 0.45s cubic-bezier(.22,1,.36,1), box-shadow 0.35s ease',
          boxShadow: active ? '0 18px 38px rgba(0,0,0,0.16)' : '0 4px 14px rgba(0,0,0,0.04)',
          cursor: 'grab',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div
          style={{
            aspectRatio: '4 / 5',
            border: '1px dashed var(--line)',
            background: 'var(--surface)',
            borderRadius: 'var(--radius, 0px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 8,
            padding: 16,
            textAlign: 'center',
          }}
        >
          <span className="display" style={{ fontSize: name === 'You?' ? '3.4rem' : '1.9rem', opacity: 0.72, lineHeight: 0.95 }}>
            {name === 'You?' ? '?' : name.toUpperCase()}
          </span>
          <span className="mono-label faint">{name === 'You?' ? 'YOUR FRAME' : 'PORTRAIT SLOT'}</span>
        </div>
        <div>
          <div className="mono-label faint">{label}</div>
          <p className="em-serif" style={{ fontSize: '1.08rem', lineHeight: 1.35, marginTop: 6 }}>
            {line}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function WhoIsItFor() {
  const [arena, setArena] = useState<ArenaKey>('school')
  const current = arenaOptions.find((a) => a.key === arena) ?? arenaOptions[0]

  return (
    <>
      <PageHead
        title="WHO IS IT FOR"
        lede="Strong ideas do more than fill a page. They start a conversation and stay with people long after the message ends."
      />

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div style={{ textAlign: 'center', maxWidth: 680, marginInline: 'auto' }}>
            <div className="mono-label faint">ARENA</div>
            <h2 className="display h2" style={{ marginTop: 8 }}>
              {current.label.toUpperCase()}
            </h2>
            <p className="dim" style={{ marginTop: 10, fontSize: '0.96rem' }}>
              {current.note}
            </p>
          </div>

          <div
            className="flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Choose an arena"
            style={{ marginTop: 28 }}
          >
            {arenaOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={arena === opt.key}
                className="chip"
                data-active={arena === opt.key}
                onClick={() => setArena(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div
            style={{
              marginTop: 32,
              padding: 'clamp(20px, 4vw, 44px)',
              border: '1px solid var(--line)',
              background: 'var(--bg)',
              borderRadius: 'var(--radius, 0px)',
              transition: 'opacity 0.25s ease, transform 0.35s ease',
            }}
          >
            <div key={arena} style={{ animation: 'fadeUp 0.35s ease' }}>
              <ArenaSvg kind={arena} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-20 items-start">
            <div>
              <h2 className="display h2">WHAT IS IN IT FOR YOU?</h2>
              <p className="lede" style={{ maxWidth: 500, marginTop: 16 }}>
                On-going projects of my team bring together learners, builders, and practitioners in real rooms with real deadlines.
              </p>
              <div
                aria-label="More coming soon"
                style={{
                  marginTop: 28,
                  width: 96,
                  height: 96,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius, 0px)',
                  background: 'var(--surface)',
                }}
              >
                <span className="display" style={{ fontSize: '3rem', lineHeight: 1 }}>?</span>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--line)' }}>
              {benefits.map((item) => (
                <div key={item} style={{ borderBottom: '1px solid var(--line)', paddingBlock: 18 }}>
                  <p className="em-serif" style={{ fontSize: 'clamp(1.1rem, 1.6vw, 1.38rem)', lineHeight: 1.35 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{
          background: 'var(--fg)',
          color: 'var(--bg)',
          textAlign: 'center',
          paddingBlock: 'clamp(80px, 14vw, 150px)',
        }}
      >
        <div className="wrap">
          <h2
            className="display"
            style={{
              fontSize: 'clamp(4.2rem, 16vw, 13rem)',
              lineHeight: 0.86,
              letterSpacing: '0.02em',
              color: 'var(--bg)',
            }}
          >
            CAUTION!
          </h2>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div style={{ textAlign: 'center', maxWidth: 640, marginInline: 'auto', marginBottom: 34 }}>
            <h2 className="display h2">THEY STARTED HERE</h2>
            <p className="dim" style={{ marginTop: 10, fontSize: '0.94rem' }}>
              Move across any frame to tilt it in 3D space.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {studentFrames.map((f) => (
              <MovableFrame key={f.id} name={f.name} line={f.line} label={f.label} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center' }}>
        <div className="wrap">
          <div className="mx-auto" style={{ maxWidth: 820 }}>
            <div className="mono-label faint">EQUATION</div>
            <h2
              className="display"
              style={{
                fontSize: 'clamp(1.85rem, 4.4vw, 3.8rem)',
                marginTop: 14,
                lineHeight: 1.05,
              }}
            >
              Who? + When? + Where? = YOU + D I S C R E E T = Future
            </h2>
          </div>
        </div>
      </section>
    </>
  )
}
