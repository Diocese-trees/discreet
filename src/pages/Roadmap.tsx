import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Download, Printer, RotateCcw, Share2 } from 'lucide-react'
import { PageHead, Reveal, MaskLine, EASE, CopyEmail } from '../components/UI'
import { InyoMark, PolarityMeter, Seal } from '../components/Graphics'
import {
  roadmapArenas,
  unlearnMyths,
  skills,
  calibration,
  polarityProfiles,
  contactEmail,
} from '../data/site'
import { memberBySlug } from '../data/team'

type PolarityKey = 'yin' | 'yang' | 'gray'
type Answers = Record<number, 'a' | 'b'>

const rail = ['ARENA', 'UNLEARN', 'LIBRARY', 'CALIBRATE', 'DOSSIER']

type Snapshot = { v: 1; arena: string | null; callSign: string; myths: string[]; picked: string[]; answers: Answers }
const STORAGE_KEY = 'discreet-roadmap-v1'

function b64(s: string) {
  const bytes = new TextEncoder().encode(s)
  let bin = ''
  bytes.forEach((b) => { bin += String.fromCharCode(b) })
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
function unb64(s: string) {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'))
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))
}

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export default function Roadmap() {
  const [step, setStep] = useState(0)
  const [arena, setArena] = useState<string | null>(null)
  const [callSign, setCallSign] = useState('')
  const [myths, setMyths] = useState<string[]>([])
  const [picked, setPicked] = useState<string[]>([])
  const [answers, setAnswers] = useState<Answers>({})
  const dossierRef = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)

  /* Restore: a shared link wins, then the last local session. */
  useEffect(() => {
    const hashQuery = window.location.hash.includes('?') ? window.location.hash.slice(window.location.hash.indexOf('?') + 1) : ''
    const params = new URLSearchParams(hashQuery || window.location.search)
    const shared = params.get('r')
    let snap: Snapshot | null = null
    if (shared) {
      try { snap = JSON.parse(unb64(shared)) as Snapshot } catch { snap = null }
    }
    if (!snap) {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) { try { snap = JSON.parse(raw) as Snapshot } catch { snap = null } }
    }
    if (!snap) return
    setArena(snap.arena ?? null)
    setCallSign(snap.callSign ?? '')
    setMyths(snap.myths ?? [])
    setPicked(snap.picked ?? [])
    setAnswers(snap.answers ?? {})
    const sealed = snap.answers && Object.keys(snap.answers).length === calibration.length
    setStep(sealed ? 4 : snap.arena ? ((snap.myths?.length ?? 0) >= 3 ? ((snap.picked?.length ?? 0) >= 2 ? 3 : 2) : 1) : 0)
  }, [])

  /* Autosave so a refresh never costs an answer. */
  useEffect(() => {
    if (step === 0 && !arena && !callSign && myths.length === 0 && picked.length === 0) return
    const snap: Snapshot = { v: 1, arena, callSign, myths, picked, answers }
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snap)) } catch { /* storage full or blocked */ }
  }, [arena, callSign, myths, picked, answers, step])

  const shareUrl = () => {
    const payload = b64(JSON.stringify({ v: 1, arena, callSign, myths, picked, answers }))
    const hashMode = window.location.hash.startsWith('#/')
    const root = `${window.location.origin}${window.location.pathname}`
    return hashMode ? `${root}#/roadmap?r=${payload}` : `${window.location.origin}/roadmap?r=${payload}`
  }

  async function share() {
    const url = shareUrl()
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      window.prompt('Copy your dossier link', url)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  const arenaObj = roadmapArenas.find((a) => a.key === arena)

  const result = useMemo(() => {
    if (Object.keys(answers).length < calibration.length) return null
    const counts: Record<PolarityKey, number> = { yin: 0, yang: 0, gray: 0 }
    calibration.forEach((c, i) => {
      const a = answers[i]
      if (!a) return
      const t = c[a].trait as PolarityKey
      counts[t] += 1
    })
    const max = Math.max(counts.yin, counts.yang, counts.gray)
    let key: PolarityKey
    if (counts.yin === max && counts.yang === max) key = 'gray'
    else if (counts.gray === max) key = 'gray'
    else if (counts.yin === max) key = 'yin'
    else key = 'yang'
    const yinPct = Math.round((counts.yin / calibration.length) * 100)
    const yangPct = Math.round((counts.yang / calibration.length) * 100)
    const pct = { yin: yinPct, yang: yangPct, gray: 100 - yinPct - yangPct }
    return { key, counts, pct, profile: polarityProfiles[key] }
  }, [answers])

  useEffect(() => {
    if (step !== 4) return
    const t = window.setTimeout(() => dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 160)
    return () => window.clearTimeout(t)
  }, [step])

  const canNext =
    step === 0 ? !!arena
    : step === 1 ? myths.length >= 3
    : step === 2 ? picked.length >= 2
    : step === 3 ? Object.keys(answers).length === calibration.length
    : false

  const toggle = (arr: string[], key: string) => (arr.includes(key) ? arr.filter((x) => x !== key) : [...arr, key])

  const restart = () => {
    setStep(0); setArena(null); setCallSign(''); setMyths([]); setPicked([]); setAnswers({})
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const chosenMyths = unlearnMyths.filter((m) => myths.includes(m.key))
  const chosenSkills = skills.filter((s) => picked.includes(s.key))

  const guides = result ? result.profile.masters.map((s) => memberBySlug(s)).filter(Boolean) : []
  const dateLabel = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()
  const nameLabel = (callSign.trim() || 'LEARNER').toUpperCase()

  const venueSteps = arenaObj
    ? [
        ['WEEK 01', `Locate and quietly secure ${arenaObj.venue}.`],
        ['WEEK 02', 'Name one owner, set the date, and invite five people by hand.'],
        ['WEEK 03', 'Run the first session. One artifact is the only deliverable.'],
        ['WEEK 04', 'Publish the artifact and a two-paragraph field note.'],
      ]
    : []

  function download() {
    if (!result || !arenaObj) return
    const guideLines = guides
      .map((g) => `<li><b>${esc(g!.name)}</b>: ${esc(g!.role)}</li>`)
      .join('')
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>DISCREET FIELD DOSSIER: ${esc(nameLabel)}</title>
<style>
  @page { margin: 16mm; }
  body { font-family: "Courier New", monospace; color:#000; background:#fff; max-width:760px; margin:0 auto; padding:40px 24px; line-height:1.55; }
  .top { display:flex; justify-content:space-between; border-bottom:2px solid #000; padding-bottom:10px; font-size:11px; letter-spacing:.16em; text-transform:uppercase; }
  h1 { font-family: "Arial Narrow", Arial, sans-serif; font-size:44px; letter-spacing:.03em; margin:24px 0 4px; text-transform:uppercase; line-height:1; }
  .sub { font-style:italic; font-family: Georgia, serif; font-size:18px; }
  .meta { margin:18px 0; border-top:1px solid #000; border-bottom:1px solid #000; }
  .row { display:flex; gap:14px; padding:6px 0; border-bottom:1px dotted #999; font-size:12px; }
  .row b { width:110px; letter-spacing:.12em; text-transform:uppercase; font-weight:normal; color:#555; }
  h2 { font-family:"Arial Narrow",Arial,sans-serif; font-size:18px; letter-spacing:.12em; text-transform:uppercase; margin:26px 0 8px; border-bottom:1px solid #000; padding-bottom:4px; }
  ul { margin:0; padding-left:18px; font-size:13px; }
  li { margin-bottom:6px; }
  .plan { display:flex; gap:18px; }
  .plan > div { flex:1; border:1px solid #000; padding:10px 12px; }
  .plan h3 { font-size:12px; letter-spacing:.14em; margin:0 0 8px; }
  .plan li { font-size:12px; }
  .sig { margin-top:32px; border-top:1px solid #000; padding-top:10px; display:flex; justify-content:space-between; font-size:10px; letter-spacing:.12em; text-transform:uppercase; }
  .stamp { display:inline-block; border:2px solid #000; padding:4px 10px; font-size:11px; letter-spacing:.2em; transform:rotate(-3deg); margin-top:10px; }
  .foot { margin-top:26px; font-size:10px; letter-spacing:.1em; color:#555; text-transform:uppercase; }
</style></head><body>
  <div class="top"><span>D I S C R E E T / FIELD DOSSIER</span><span>FROM LEARNER, BY LEARNERS</span></div>
  <h1>${esc(nameLabel)}</h1>
  <div class="sub">${esc(result.profile.title)}</div>
  <div class="stamp">ALREADY HERE</div>
  <div class="meta">
    <div class="row"><b>Arena</b><span>${esc(arenaObj.title)}</span></div>
    <div class="row"><b>Venue</b><span>${esc(arenaObj.venue)}</span></div>
    <div class="row"><b>Profile</b><span>${esc(result.profile.short)}</span></div>
    <div class="row"><b>Sealed</b><span>${dateLabel} · KARACHI</span></div>
  </div>
  <h2>The Read</h2>
  <p style="font-size:13px">${esc(result.profile.body)}</p>
  <h2>30 / 60 / 90</h2>
  <div class="plan">
    <div><h3>30 DAYS</h3><ul>${result.profile.plan.d30.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div><h3>60 DAYS</h3><ul>${result.profile.plan.d60.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div><h3>90 DAYS</h3><ul>${result.profile.plan.d90.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  </div>
  <h2>What You Unlearn</h2>
  <ul>${chosenMyths.map((m) => `<li>${esc(m.text)}: <i>${esc(m.note)}</i></li>`).join('')}</ul>
  <h2>Basic Library Audit</h2>
  <ul>${chosenSkills.map((s) => `<li>${esc(s.label)}</li>`).join('')}</ul>
  <h2>Recommended Guides</h2>
  <ul>${guideLines}</ul>
  <h2>Venue Sequence</h2>
  <ul>${venueSteps.map(([w, v]) => `<li><b>${esc(w)}</b>: ${esc(v)}</li>`).join('')}</ul>
  <div class="sig"><span>SEALED BY D I S C R E E T</span><span>DESIGNED BY AFSHAN SOHRAB</span></div>
  <div class="foot">This dossier is a working document, not a certificate. Print it, mark it, and date the first move.</div>
</body></html>`
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `discreet-dossier-${(callSign.trim() || 'learner').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <PageHead
        n="12"
        kicker="THE ROADMAP ENGINE / FOUR INPUTS · ONE DOSSIER"
        title={<>GET YOUR<br />ROADMAP</>}
        lede={
          <>
            Four honest inputs, where you stand, what must die, what you can already execute, and how your polarity leans. The engine returns a sealed 30-60-90 dossier you can print, mark and actually run.
          </>
        }
        ghost="DIRECTION YOU CAN PRINT IS DIRECTION YOU CAN DEFEND."
        printHidden
      />

      <section className="section print-hide" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-[0.72fr_1.28fr] gap-10 lg:gap-16 items-start">
            <div>
              <span className="kicker-row">THE ENGINE</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.2rem,4.2vw,4rem)', marginTop: 16 }}>
                <MaskLine>FOUR ANSWERS.</MaskLine>
                <MaskLine delay={0.06}><span className="outline-fg">ONE MOVE.</span></MaskLine>
              </h2>
              <p className="lede" style={{ marginTop: 18, maxWidth: 420 }}>
                No account, no email gate, no dashboard. Answer honestly in under two minutes and the dossier generates on this page, free, printable, yours.
              </p>
              <div className="hidden lg:block" style={{ maxWidth: 300, marginTop: 30 }}>
                <InyoMark className="w-full h-auto" />
              </div>
              <div className="mt-6" style={{ maxWidth: 380 }}>
                <div className="mono-label faint">PROGRESS</div>
                <div style={{ height: 2, background: 'var(--line-soft)', marginTop: 8, position: 'relative' }}>
                  <motion.div animate={{ width: `${(step / 4) * 100}%` }} transition={{ duration: 0.5, ease: EASE }} style={{ position: 'absolute', inset: '0 auto 0 0', background: 'var(--fg)' }} />
                </div>
              </div>
            </div>

            <div style={{ border: '1px solid var(--line)', background: 'var(--bg)' }}>
              <div className="step-rail" style={{ border: 0, borderBottom: '1px solid var(--line)' }}>
                {rail.map((r, i) => (
                  <div key={r} className="step-node" data-state={i === step ? 'active' : i < step ? 'done' : undefined}>
                    0{i + 1} · {r}
                  </div>
                ))}
              </div>

              <div style={{ padding: 'clamp(20px,3vw,34px)' }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE }}>
                    {step === 0 ? (
                      <div>
                        <span className="mono-label faint">STEP 01 / SELECT YOUR ARENA</span>
                        <h3 className="display" style={{ fontSize: 'clamp(1.7rem,2.8vw,2.4rem)', marginTop: 10 }}>WHERE DO YOU STAND?</h3>
                        <p className="dim" style={{ fontSize: '.84rem', lineHeight: 1.6, marginTop: 6 }}>Pick the room you are actually in, not the one you wish you were in.</p>
                        <div className="grid sm:grid-cols-2 gap-3" style={{ marginTop: 20 }}>
                          {roadmapArenas.map((a) => (
                            <button key={a.key} className="opt-card" data-selected={arena === a.key} onClick={() => setArena(a.key)} aria-pressed={arena === a.key}>
                              <div>
                                <div className="oc-title">{a.title}</div>
                                <div className="oc-desc">{a.desc}</div>
                              </div>
                              <div className="mono-label faint" style={{ fontSize: '.68rem' }}>{arena === a.key ? '● SELECTED' : '○ SELECT'}</div>
                            </button>
                          ))}
                        </div>
                        <div className="form-ink" style={{ marginTop: 24, maxWidth: 420 }}>
                          <label htmlFor="call-sign">CALL SIGN / OPTIONAL</label>
                          <input id="call-sign" value={callSign} onChange={(e) => setCallSign(e.target.value)} placeholder="How should the dossier address you?" />
                          <p className="mono-label faint" style={{ marginTop: 10, lineHeight: 1.7 }}>No data is collected, sold or added to a list.</p>
                        </div>
                      </div>
                    ) : null}

                    {step === 1 ? (
                      <div>
                        <span className="mono-label faint">STEP 02 / UNLEARN CHECKLIST</span>
                        <h3 className="display" style={{ fontSize: 'clamp(1.7rem,2.8vw,2.4rem)', marginTop: 10 }}>WHAT MUST DIE FIRST?</h3>
                        <p className="dim" style={{ fontSize: '.84rem', lineHeight: 1.6, marginTop: 6 }}>Tick every inherited habit you are actually willing to bury. Minimum three.</p>
                        <div style={{ marginTop: 14 }}>
                          {unlearnMyths.map((m) => {
                            const on = myths.includes(m.key)
                            return (
                              <button key={m.key} className="tick-row" data-checked={on} onClick={() => setMyths((prev) => toggle(prev, m.key))} aria-pressed={on}>
                                <span className="tick-box">{on ? <Check size={11} strokeWidth={2} /> : null}</span>
                                <span>
                                  <span className="display" style={{ fontSize: '1.05rem', letterSpacing: '.04em' }}>{m.text.toUpperCase()}</span>
                                  <span className="dim" style={{ display: 'block', fontSize: '.76rem', marginTop: 2 }}>{m.note}</span>
                                </span>
                              </button>
                            )
                          })}
                        </div>
                        <div className="mono-label faint" style={{ marginTop: 12 }}>{myths.length} / {unlearnMyths.length} SELECTED · MINIMUM 3</div>
                      </div>
                    ) : null}

                    {step === 2 ? (
                      <div>
                        <span className="mono-label faint">STEP 03 / STORAGE &amp; BASIC LIBRARY AUDIT</span>
                        <h3 className="display" style={{ fontSize: 'clamp(1.7rem,2.8vw,2.4rem)', marginTop: 10 }}>WHAT CAN YOU ALREADY EXECUTE?</h3>
                        <p className="dim" style={{ fontSize: '.84rem', lineHeight: 1.6, marginTop: 6 }}>Choose the skills you can demonstrably use today, without a certificate. Minimum two.</p>
                        <div className="grid sm:grid-cols-2 gap-3" style={{ marginTop: 20 }}>
                          {skills.map((s) => {
                            const on = picked.includes(s.key)
                            return (
                              <button key={s.key} className="opt-card" data-selected={on} onClick={() => setPicked((prev) => toggle(prev, s.key))} aria-pressed={on}>
                                <div className="oc-title" style={{ fontSize: '1.15rem' }}>{s.label}</div>
                                <div className="mono-label faint" style={{ fontSize: '.68rem' }}>{on ? '● IN THE LIBRARY' : '○ ADD TO LIBRARY'}</div>
                              </button>
                            )
                          })}
                        </div>
                        <div className="mono-label faint" style={{ marginTop: 14 }}>{picked.length} / {skills.length} SELECTED · MINIMUM 2</div>
                      </div>
                    ) : null}

                    {step === 3 ? (
                      <div>
                        <span className="mono-label faint">STEP 04 / POLARITY CALIBRATION</span>
                        <h3 className="display" style={{ fontSize: 'clamp(1.7rem,2.8vw,2.4rem)', marginTop: 10 }}>HOW DOES YOUR INSTINCT LEAN?</h3>
                        <p className="dim" style={{ fontSize: '.84rem', lineHeight: 1.6, marginTop: 6 }}>Answer as you actually behave under pressure, not as you would like to.</p>
                        <div style={{ marginTop: 18, display: 'grid', gap: 20 }}>
                          {calibration.map((c, i) => (
                            <div key={i}>
                              <div className="mono-label faint">Q0{i + 1} / 04</div>
                              <div className="display" style={{ fontSize: '1.12rem', marginTop: 4, lineHeight: 1.2, letterSpacing: '.03em' }}>{c.q.toUpperCase()}</div>
                              <div className="grid sm:grid-cols-2 gap-2" style={{ marginTop: 8 }}>
                                {(['a', 'b'] as const).map((k) => {
                                  const on = answers[i] === k
                                  return (
                                    <button key={k} className="opt-card" data-selected={on} onClick={() => setAnswers((prev) => ({ ...prev, [i]: k }))} aria-pressed={on} style={{ minHeight: 66 }}>
                                      <div className="oc-desc" style={{ color: on ? 'inherit' : 'var(--muted)' }}>{c[k].label}</div>
                                      <div className="mono-label faint" style={{ fontSize: '.48rem' }}>{on ? '● CHOSEN' : k.toUpperCase()}</div>
                                    </button>
                                  )
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {step === 4 && result ? (
                      <div style={{ textAlign: 'left' }}>
                        <span className="mono-label faint">DOSSIER SEALED</span>
                        <h3 className="display" style={{ fontSize: 'clamp(2rem,3.4vw,3rem)', marginTop: 8 }}>{result.profile.title}</h3>
                        <p className="em-serif" style={{ fontSize: '1.25rem', lineHeight: 1.35, marginTop: 6 }}>{result.profile.short}</p>
                        <div className="flex flex-wrap gap-2" style={{ marginTop: 18 }}>
                          <button className="btn btn--solid btn--sm" onClick={download}><Download size={14} strokeWidth={1.6} /> DOWNLOAD DOSSIER</button>
                          <button className="btn btn--sm" onClick={() => window.print()}><Printer size={14} strokeWidth={1.6} /> PRINT</button>
                          <button className="btn btn--sm" onClick={share}><Share2 size={14} strokeWidth={1.6} /> {copied ? 'LINK COPIED' : 'SHARE LINK'}</button>
                          <button className="btn btn--sm" onClick={restart}><RotateCcw size={14} strokeWidth={1.6} /> START OVER</button>
                        </div>
                        <div className="mono-label faint" style={{ marginTop: 20 }}>SCROLL DOWN · YOUR SEALED DOSSIER IS BELOW.</div>
                      </div>
                    ) : null}
                  </motion.div>
                </AnimatePresence>

                {step < 4 ? (
                  <div className="flex items-center justify-between gap-3" style={{ borderTop: '1px solid var(--line)', marginTop: 24, paddingTop: 16 }}>
                    <button className="btn btn--sm" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} style={{ opacity: step === 0 ? 0.35 : 1 }}>
                      Back
                    </button>
                    <span className="mono-label faint">{step + 1} / 04</span>
                    <button
                      className="btn btn--sm btn--solid"
                      onClick={() => setStep((s) => s + 1)}
                      disabled={!canNext}
                      style={{ opacity: canNext ? 1 : 0.35 }}
                    >
                      {step === 3 ? 'SEAL THE DOSSIER' : 'CONTINUE'} <ArrowRight size={14} strokeWidth={1.6} />
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {step === 4 && result ? (
        <section className="section" ref={dossierRef} style={{ background: 'var(--surface)' }} id="dossier">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4 no-print" style={{ marginBottom: 20 }}>
              <div>
                <span className="kicker-row">THE OUTPUT / MONOCHROME · TYPEWRITER</span>
                <h2 className="display" style={{ fontSize: 'clamp(1.8rem,3.2vw,2.8rem)', marginTop: 10 }}>YOUR FIELD DOSSIER</h2>
              </div>
              <div className="flex gap-2">
                <button className="btn btn--sm" onClick={() => window.print()}><Printer size={14} strokeWidth={1.6} /> PRINT</button>
                <button className="btn btn--solid btn--sm" onClick={download}><Download size={14} strokeWidth={1.6} /> DOWNLOAD .HTML</button>
                <button className="btn btn--sm" onClick={share}><Share2 size={14} strokeWidth={1.6} /> {copied ? 'LINK COPIED' : 'SHARE LINK'}</button>
              </div>
            </div>

            <div className="dossier">
              <div className="flex items-start justify-between gap-4" style={{ borderBottom: '1px solid #000', paddingBottom: 10 }}>
                <div className="mono-label">D I S C R E E T · FIELD DOSSIER</div>
                <div className="mono-label" style={{ textAlign: 'right' }}>SEALED {dateLabel}</div>
              </div>

              <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8" style={{ marginTop: 24 }}>
                <div>
                  <div className="mono-label" style={{ color: '#555' }}>CALL SIGN</div>
                  <h1 className="display" style={{ fontSize: 'clamp(2.6rem,6vw,4.8rem)', marginTop: 4, lineHeight: .86 }}>{nameLabel}</h1>
                  <div className="display" style={{ fontSize: 'clamp(1.3rem,2.4vw,1.7rem)', marginTop: 8, lineHeight: 1, letterSpacing: '.03em' }}>{result.profile.title}</div>
                  <p className="em-serif" style={{ fontSize: '1.35rem', lineHeight: 1.35, marginTop: 10, color: '#222' }}>{result.profile.short}</p>
                  <div className="stamp" style={{ marginTop: 16 }}>ALREADY HERE</div>
                </div>
                <div style={{ color: '#000' }}>
                  <PolarityMeter polarity={result.pct} compact />
                  <div className="mono-label" style={{ marginTop: 12, color: '#555' }}>CALIBRATION {result.counts.yin} YIN · {result.counts.yang} YANG · {result.counts.gray} GRAY</div>
                </div>
              </div>

              <div style={{ marginTop: 24 }}>
                {[
                  ['ARENA', arenaObj?.title ?? '·'],
                  ['VENUE', arenaObj?.venue ?? '·'],
                  ['PROFILE', result.profile.title],
                ].map(([k, v]) => (
                  <div key={k} className="dossier-row">
                    <b>{k}</b>
                    <span>{v}</span>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: '.88rem', lineHeight: 1.7, marginTop: 18, color: '#222' }}>{result.profile.body}</p>

              <div className="mono-label" style={{ marginTop: 26, borderBottom: '1px solid #000', paddingBottom: 4 }}>THE READ / 30 · 60 · 90</div>
              <div className="grid md:grid-cols-3 gap-4" style={{ marginTop: 14 }}>
                {([['30 DAYS', result.profile.plan.d30], ['60 DAYS', result.profile.plan.d60], ['90 DAYS', result.profile.plan.d90]] as const).map(([label, list]) => (
                  <div key={label} style={{ border: '1px solid #000', padding: '12px 14px' }}>
                    <div className="display" style={{ fontSize: '1.1rem', letterSpacing: '.06em' }}>{label}</div>
                    <ol style={{ margin: '8px 0 0', paddingLeft: 16, fontSize: '.74rem', lineHeight: 1.55, color: '#222' }}>
                      {list.map((item) => <li key={item} style={{ marginBottom: 6 }}>{item}</li>)}
                    </ol>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-8" style={{ marginTop: 24 }}>
                <div>
                  <div className="mono-label" style={{ borderBottom: '1px solid #000', paddingBottom: 4 }}>WHAT YOU UNLEARN</div>
                  <ul style={{ margin: '10px 0 0', paddingLeft: 16, fontSize: '.78rem', lineHeight: 1.6, color: '#222' }}>
                    {chosenMyths.map((m) => <li key={m.key} style={{ marginBottom: 5 }}>{m.text}: <i>{m.note}</i></li>)}
                  </ul>
                  <div className="mono-label" style={{ borderBottom: '1px solid #000', paddingBottom: 4, marginTop: 20 }}>BASIC LIBRARY</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                    {chosenSkills.map((s) => <span key={s.key} className="chip" style={{ borderColor: '#000', color: '#000' }}>{s.label}</span>)}
                  </div>
                </div>
                <div>
                  <div className="mono-label" style={{ borderBottom: '1px solid #000', paddingBottom: 4 }}>RECOMMENDED GUIDES</div>
                  <div style={{ marginTop: 10 }}>
                    {guides.map((g) => (
                      <div key={g!.slug} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, borderBottom: '1px dotted rgba(0,0,0,.3)', paddingBlock: 5, fontSize: '.78rem' }}>
                        <span style={{ fontWeight: 600 }}>{g!.name}</span>
                        <span style={{ color: '#555', textAlign: 'right' }}>{g!.council}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mono-label" style={{ borderBottom: '1px solid #000', paddingBottom: 4, marginTop: 20 }}>VENUE SEQUENCE</div>
                  {venueSteps.map(([w, v]) => (
                    <div key={w} className="dossier-row">
                      <b>{w}</b>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 26, borderTop: '1px solid #000', paddingTop: 12, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'end' }}>
                <div>
                  <div className="mono-label" style={{ color: '#555' }}>SEALED BY D I S C R E E T · FROM LEARNER, BY LEARNERS</div>
                  <div className="mono-label" style={{ marginTop: 4, color: '#555' }}>THIS IS A WORKING DOCUMENT, NOT A CERTIFICATE.</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="script" style={{ fontSize: '2rem', lineHeight: .9 }}>Afshan</div>
                  <div className="mono-label" style={{ color: '#555' }}>DESIGNED BY AFSHAN SOHRAB</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 no-print" style={{ marginTop: 24 }}>
              <Link to="/mentors" className="btn btn--sm">Find a guide <ArrowRight size={14} strokeWidth={1.6} /></Link>
              <Link to="/master-of-gray" className="btn btn--sm">The masters' chambers</Link>
              <a href={`mailto:${contactEmail}?subject=Roadmap%20follow-up`} className="btn btn--sm">Send it to the council</a>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section print-hide">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">
            <div>
              <span className="kicker-row">BEFORE YOU START</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>THREE NOTES<br />FROM THE ROOM.</h2>
              <p className="lede" style={{ marginTop: 16, maxWidth: 440 }}>
                The dossier is only as honest as the inputs. These are the instructions we give every learner before they open it.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {[
                ['01', 'ANSWER FOR THE MIRROR', 'Not for a mentor, not for a parent, not for the version of you that wants to look decisive. The dossier will be useless if it describes someone else.'],
                ['02', 'PICK THE UNCOMFORTABLE MYTH', 'The checklist only works if you bury the habit that is actually costing you, usually the most respectable one.'],
                ['03', 'DATE THE FIRST MOVE', 'A plan without a date is a preference. Open the dossier, choose one line from the 30-day column, and put a real date on it today.'],
              ].map(([n, t, b]) => (
                <Reveal key={n}>
                  <div className="grid grid-cols-[44px_1fr] gap-4" style={{ borderBottom: '1px solid var(--line)', paddingBlock: 18 }}>
                    <span className="mono-label faint">{n}</span>
                    <div>
                      <div className="display" style={{ fontSize: '1.3rem' }}>{t}</div>
                      <p className="dim" style={{ fontSize: '.82rem', lineHeight: 1.6, marginTop: 4 }}>{b}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5" style={{ marginTop: 34 }}>
            <Seal className="w-20 h-20" />
            <div>
              <div className="mono-label faint">QUESTIONS BEFORE YOU SEAL IT?</div>
              <div className="flex items-center flex-wrap" style={{ marginTop: 4 }}>
                <a href={`mailto:${contactEmail}`} className="ink hover-line" style={{ fontSize: '.9rem', display: 'inline-block' }}>{contactEmail}</a>
                <CopyEmail email={contactEmail} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}