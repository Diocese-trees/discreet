import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { SectionHead, Reveal, MaskLine, Typewriter } from '../components/UI'
import { Monogram, PolarityMeter, Seal } from '../components/Graphics'
import { team, memberBySlug } from '../data/team'
import { contactEmail } from '../data/site'

const intents = [
  'Ask a question about the work',
  'Request a 1-to-1 session',
  'Propose a collaboration',
  'Invite the collective to a campus',
  'Something else entirely',
]

export default function MemberPage() {
  const { slug } = useParams()
  const member = slug ? memberBySlug(slug) : undefined

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [intent, setIntent] = useState(intents[0])
  const [note, setNote] = useState('')
  const [drafted, setDrafted] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!member) {
    return (
      <section className="section" style={{ paddingTop: 'clamp(60px,9vw,120px)' }}>
        <div className="wrap">
          <span className="mono-label faint">12 / TEAM — NOT FOUND</span>
          <h1 className="display h1" style={{ marginTop: 16 }}>THIS NAME<br />IS NOT HERE.</h1>
          <p className="lede" style={{ marginTop: 16, maxWidth: 480 }}>
            The page you followed does not belong to any member of the collective. The index below is the full, verified list.
          </p>
          <Link to="/team" className="btn btn--solid" style={{ marginTop: 24 }}>
            <ArrowLeft size={15} strokeWidth={1.6} /> BACK TO THE COLLECTIVE
          </Link>
        </div>
      </section>
    )
  }

  const idx = team.findIndex((m) => m.slug === member.slug)
  const prev = team[(idx - 1 + team.length) % team.length]
  const next = team[(idx + 1) % team.length]
  const firstName = member.name.split(' ')[0]

  const plain = `To ${member.name} (${member.council})\n\nIntent: ${intent}\nFrom: ${name || '—'} <${email || '—'}>\n\n${note || '—'}\n\nSent from the D I S C R E E T collective dossier page.`

  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `[Collective] ${intent} — ${name || 'A learner'}`
  )}&body=${encodeURIComponent(plain)}`

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setDrafted(true)
  }

  async function copyInquiry() {
    try {
      await navigator.clipboard.writeText(plain)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* Clipboard unavailable — the mail link remains the fallback. */
    }
  }

  const confirmation = `Drafted for ${member.name}. Open your mail client to deliver the note — the subject and body are already written.`

  return (
    <>
      <section className="section" style={{ paddingTop: 'clamp(28px,4vw,44px)', paddingBottom: 'clamp(30px,4vw,50px)' }}>
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBottom: 14 }}>
            <Link to="/team" className="mono-label hover-line" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <ArrowLeft size={14} strokeWidth={1.6} /> BACK TO THE D I S C R E E T COLLECTIVE
            </Link>
            <span className="mono-label faint">FILE 12 / MEMBER DOSSIER · {String(idx + 1).padStart(2, '0')} / 28</span>
          </div>

          <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-10 lg:gap-16 items-center" style={{ marginTop: 'clamp(28px,4vw,48px)' }}>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="polarity-badge">{member.polarityLabel}</span>
                <span className="mono-label faint">{member.council}</span>
              </div>
              <h1 className="display" style={{ fontSize: 'clamp(3.1rem,8.4vw,8rem)', marginTop: 18, lineHeight: .82 }}>{member.name}</h1>
              <div className="ink" style={{ fontSize: 'clamp(.78rem,1.1vw,.92rem)', marginTop: 16, letterSpacing: '.1em', textTransform: 'uppercase' }}>{member.role}</div>
              <div className="dim" style={{ fontSize: '.86rem', marginTop: 8 }}>{member.domain}</div>
              <div className="flex flex-wrap gap-2" style={{ marginTop: 20 }}>
                {member.filters.map((f) => <span key={f} className="chip">{f}</span>)}
                {member.featured ? <span className="chip" data-active="true">FEATURED</span> : null}
              </div>
            </div>

            <div style={{ border: '1px solid var(--line)', padding: 'clamp(18px,3vw,28px)', position: 'relative', overflow: 'hidden' }}>
              <div className="dotfield absolute inset-0" style={{ color: 'var(--fg)', opacity: .1 }} />
              <div style={{ position: 'relative', display: 'grid', placeItems: 'center', gap: 10 }}>
                <Monogram initials={member.initials} polarity={member.polarity} size={220} />
                <div className="mono-label faint">{member.initials} · EST. KHI 2026</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16" style={{ borderTop: '1px solid var(--line)', paddingTop: 'clamp(28px,4vw,48px)' }}>
            <div>
              <span className="kicker-row">THE READ</span>
              <h2 className="display" style={{ fontSize: 'clamp(1.7rem,2.8vw,2.4rem)', marginTop: 12 }}>WHO THIS<br />PERSON IS.</h2>
              <p className="dim" style={{ fontSize: '.92rem', lineHeight: 1.75, marginTop: 16, maxWidth: 520 }}>{member.bio}</p>
              <div className="mono-label faint" style={{ marginTop: 18 }}>
                SOURCE STANDARD / {member.quoteSource.startsWith('— on record') || member.quoteSource.includes('on record') || member.quoteSource.includes('brand kit') ? 'VERBATIM OR CORE DOCUMENT' : 'DISCREET OPERATING NOTE'}
              </div>
            </div>
            <div>
              <span className="kicker-row">SIGNATURE PHILOSOPHY</span>
              <p className="em-serif" style={{ fontSize: 'clamp(1.5rem,2.6vw,2.2rem)', lineHeight: 1.3, marginTop: 14 }}>
                “{member.quote}”
              </p>
              <div className="mono-label faint" style={{ marginTop: 10 }}>{member.quoteSource}</div>
              <div className="flex items-end justify-between gap-4" style={{ marginTop: 22, borderTop: '1px solid var(--line)', paddingTop: 16 }}>
                <div>
                  <div className="script" style={{ fontSize: 'clamp(2rem,3.4vw,3rem)', lineHeight: .9 }}>{firstName}</div>
                  <div className="mono-label faint" style={{ marginTop: 4 }}>SIGNED / {member.initials}</div>
                </div>
                <Seal className="w-16 h-16 shrink-0" />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16" style={{ marginTop: 'clamp(38px,5vw,64px)' }}>
            <div>
              <span className="kicker-row">POLARITY BALANCE</span>
              <h2 className="display" style={{ fontSize: 'clamp(1.7rem,2.8vw,2.4rem)', marginTop: 12 }}>WHERE THE<br />WEIGHT SITS.</h2>
              <p className="dim" style={{ fontSize: '.86rem', lineHeight: 1.65, marginTop: 14, maxWidth: 420 }}>
                A working read of how this member leads — not a personality test. Yin for form and depth, Yang for momentum, Gray for judgement and law.
              </p>
              <div className="mono-label faint" style={{ marginTop: 16 }}>{member.polarityLabel}</div>
            </div>
            <div style={{ border: '1px solid var(--line)', padding: 'clamp(20px,3vw,34px)' }}>
              <PolarityMeter polarity={member.polarity} />
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <SectionHead
            index="01"
            label="CAPABILITIES"
            title={<>WHAT THEY<br />BRING TO THE ROOM.</>}
            aside="Four working capacities, each attached to a real room, module or deliverable inside the initiative."
          />
          <div className="grid md:grid-cols-2" style={{ borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
            {member.capabilities.map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 0.05}>
                <div className="pol-card" style={{ minHeight: 200, height: '100%' }}>
                  <div className="flex items-center justify-between">
                    <span className="card-index">C—0{i + 1}</span>
                    <span className="mono-label dim" style={{ fontSize: '.68rem' }}>{c.tag}</span>
                  </div>
                  <h3 className="display" style={{ fontSize: 'clamp(1.4rem,2vw,1.8rem)', marginTop: 16 }}>{c.title}</h3>
                  <p className="dim" style={{ fontSize: '.83rem', lineHeight: 1.6, marginTop: 8 }}>{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
            <div>
              <span className="kicker-row">PROOF / MILESTONES</span>
              <h2 className="display" style={{ fontSize: 'clamp(2rem,3.6vw,3.2rem)', marginTop: 12 }}>
                <MaskLine>ON THE</MaskLine>
                <MaskLine delay={0.06}><span className="outline-fg">RECORD.</span></MaskLine>
              </h2>
              <p className="dim" style={{ fontSize: '.86rem', lineHeight: 1.65, marginTop: 14, maxWidth: 380 }}>
                Claims are tied to rooms, modules and deliverables — not adjectives. Where a line is a brief rather than a quotation, it is labelled as one.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {member.proof.map((p) => (
                <div key={p.label} className="grid grid-cols-[104px_1fr] gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 18 }}>
                  <span className="mono-label faint">{p.label}</span>
                  <span className="dim" style={{ fontSize: '.86rem', lineHeight: 1.6 }}>{p.detail}</span>
                </div>
              ))}
              <div className="flex items-center gap-3" style={{ marginTop: 20 }}>
                <span style={{ width: 6, height: 6, background: 'var(--fg)', display: 'inline-block', borderRadius: 99 }} />
                <span className="mono-label faint">VERIFIED BY THE COLLECTIVE · 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }} id="inquire">
        <div className="wrap">
          <SectionHead
            index="02"
            label="DIRECT INQUIRY"
            title={<>WRITE TO<br />{firstName.toUpperCase()}.</>}
            aside="A short, specific note travels further than a compliment. State what you are building, what you need, and what you have already tried."
          />

          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
            <div>
              <p className="lede" style={{ maxWidth: 400 }}>
                Inquiries are read in order and answered within 72 hours where possible. No fees are charged for a first conversation — and no data is collected, sold or added to a list.
              </p>
              <div className="mono-label faint" style={{ marginTop: 18, lineHeight: 1.9 }}>
                ROUTE / {member.name.toUpperCase()}<br />
                COUNCIL / {member.council.toUpperCase()}<br />
                DOMAIN / {member.domain.toUpperCase()}
              </div>
              <div className="mono-label faint" style={{ marginTop: 18 }}>
                PREFER THE GENERAL DESK? WRITE TO {contactEmail.toUpperCase()}
              </div>
            </div>

            <form className="form-ink" onSubmit={onSubmit}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="inq-name">YOUR NAME</label>
                  <input id="inq-name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
                </div>
                <div>
                  <label htmlFor="inq-email">EMAIL</label>
                  <input id="inq-email" type="email" required autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@domain.com" />
                </div>
              </div>
              <div style={{ marginTop: 20 }}>
                <label htmlFor="inq-intent">INTENT</label>
                <select id="inq-intent" value={intent} onChange={(e) => setIntent(e.target.value)}>
                  {intents.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div style={{ marginTop: 20 }}>
                <label htmlFor="inq-note">THE NOTE</label>
                <textarea id="inq-note" required rows={5} value={note} onChange={(e) => setNote(e.target.value)} placeholder={`What are you building, and what would you like to ask ${firstName}?`} style={{ resize: 'vertical' }} />
              </div>

              <div className="flex flex-wrap items-center gap-3" style={{ marginTop: 22 }}>
                <button type="submit" className="btn btn--solid">
                  <Check size={15} strokeWidth={1.8} /> DRAFT THE INQUIRY
                </button>
                <span className="mono-label faint">NO LIST. NO FUNNEL. NO FEE.</span>
              </div>

              {drafted ? (
                <div style={{ marginTop: 22, border: '1px solid var(--line)', padding: '16px 18px' }}>
                  <div className="mono-label faint">INQUIRY READY</div>
                  <p className="ink" style={{ fontSize: '.82rem', lineHeight: 1.7, marginTop: 8, minHeight: '3.4em' }}>
                    <Typewriter key={`${name}-${intent}`} text={confirmation} speed={18} />
                  </p>
                  <div className="flex flex-wrap gap-2" style={{ marginTop: 12 }}>
                    <a href={mailto} className="btn btn--sm">
                      OPEN IN MAIL <ArrowUpRight size={14} strokeWidth={1.6} />
                    </a>
                    <button type="button" className="btn btn--sm" onClick={copyInquiry}>
                      {copied ? 'COPIED' : 'COPY INQUIRY'}
                    </button>
                  </div>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" style={{ borderTop: '1px solid var(--line)', paddingTop: 22 }}>
            <div>
              <div className="mono-label faint">BACK TO THE COLLECTIVE</div>
              <Link to="/team" className="display" style={{ fontSize: 'clamp(1.5rem,2.6vw,2.1rem)', display: 'inline-flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
                <ArrowLeft size={20} strokeWidth={1.4} /> D I S C R E E T COLLECTIVE
              </Link>
            </div>
            <div className="flex gap-3">
              <Link to={`/team/${prev.slug}`} className="btn btn--sm" aria-label={`Previous member: ${prev.name}`}>
                <ArrowLeft size={14} strokeWidth={1.6} /> {prev.name.split(' ')[0]}
              </Link>
              <Link to={`/team/${next.slug}`} className="btn btn--sm" aria-label={`Next member: ${next.name}`}>
                {next.name.split(' ')[0]} <ArrowRight size={14} strokeWidth={1.6} />
              </Link>
            </div>
          </div>
          <div className="mono-label faint" style={{ marginTop: 24, textAlign: 'center', lineHeight: 1.8 }}>
            D I S C R E E T — FROM LEARNER, BY LEARNERS · VISUAL IDENTITY & BRAND ARCHITECTURE BY AFSHAN SOHRAB
          </div>
        </div>
      </section>
    </>
  )
}