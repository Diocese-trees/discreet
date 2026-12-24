import { spawn } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

const CHROME = 'C:\\Users\\MRNJ2\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe'
const REPO = 'C:\\Users\\MRNJ2\\.gemini\\antigravity\\scratch\\discreet-audit'
const OUT_DIR = resolve(REPO, 'public/worksheets')
const SCRATCH = 'C:\\Users\\MRNJ2\\.gemini\\antigravity\\brain\\0a23f96a-5340-4bbb-92f4-e162e0a2f74c\\scratch'

mkdirSync(OUT_DIR, { recursive: true })

function linesHtml(count) {
  return Array.from({ length: count }, (_, i) => `<div class="line-row"><span class="ln">${i + 1}.</span><span class="rule"></span></div>`).join('')
}

function scaleHtml() {
  return `<div class="scale">${Array.from({ length: 10 }, (_, i) => `<span class="dot">${i + 1}</span>`).join('')}</div>`
}

function buildHtml(mode) {
  const isSun = mode === 'sun'
  const logoFile = isSun ? 'discreet-mark-light.jpg' : 'discreet-mark-dark.jpg'
  const logoB64 = readFileSync(resolve(REPO, 'public/brand', logoFile)).toString('base64')
  const bg = isSun ? '#f4f1ea' : '#09090b'
  const surface = isSun ? '#faf8f4' : '#111114'
  const fg = isSun ? '#1a1918' : '#e4e4e7'
  const muted = isSun ? '#5b5750' : '#a1a1aa'
  const line = isSun ? '#d4cbb8' : '#27272a'
  const radius = isSun ? '14px' : '0px'
  const pill = isSun ? '9999px' : '0px'
  const bodyFont = isSun ? '"IBM Plex Serif", Georgia, serif' : '"IBM Plex Sans", system-ui, sans-serif'
  const label = isSun ? 'SUN · VINTAGE PAPER' : 'MOON · OBSIDIAN'

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>D I S C R E E T - Ikigai Worksheet (${mode.toUpperCase()})</title>
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: ${bg}; color: ${fg}; font-family: ${bodyFont}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .page { width: 210mm; height: 297mm; padding: 15mm 16mm 14mm; page-break-after: always; break-after: page; display: flex; flex-direction: column; justify-content: space-between; background: ${bg}; }
  .page:last-child { page-break-after: auto; break-after: auto; }

  .hdr { display: flex; justify-content: space-between; align-items: center; padding-bottom: 10px; border-bottom: 1.5px solid ${fg}; margin-bottom: 18px; }
  .hdr-l { display: flex; align-items: center; gap: 10px; }
  .hdr-l img { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
  .brand { font-family: "Bebas Neue", "Arial Narrow", sans-serif; font-size: 18pt; letter-spacing: 0.14em; line-height: 1; }
  .meta { font-family: "IBM Plex Sans", sans-serif; font-size: 6.8pt; letter-spacing: 0.14em; text-transform: uppercase; color: ${muted}; text-align: right; line-height: 1.45; }

  .tag { display: inline-block; padding: 2px 10px; border: 1px solid ${fg}; border-radius: ${pill}; font-family: "IBM Plex Sans", sans-serif; font-size: 6.6pt; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 8px; }
  h1 { font-family: "Bebas Neue", "Arial Narrow", sans-serif; font-size: 32pt; letter-spacing: 0.05em; line-height: 0.96; margin: 0 0 6px; }
  .lead { font-size: 9.2pt; line-height: 1.5; color: ${muted}; margin: 0 0 18px; max-width: 62ch; }

  .sec { background: ${surface}; border: 1px solid ${line}; border-radius: ${radius}; padding: 14px 16px; margin-bottom: 14px; }
  .sec-title { font-family: "Bebas Neue", "Arial Narrow", sans-serif; font-size: 17pt; letter-spacing: 0.06em; margin: 0 0 4px; line-height: 1; }
  .sec-desc { font-size: 8.6pt; line-height: 1.45; color: ${muted}; margin: 0 0 12px; }
  .prompt-label { font-family: "IBM Plex Sans", sans-serif; font-size: 7.4pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin: 0 0 8px; }

  .line-row { display: flex; align-items: flex-end; gap: 8px; height: 26px; }
  .ln { font-family: "IBM Plex Sans", sans-serif; font-size: 8pt; color: ${muted}; width: 16px; }
  .rule { flex: 1; border-bottom: 1px solid ${line}; height: 1px; margin-bottom: 4px; }

  .pair-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 12px; }
  .pair-box { border: 1px solid ${line}; border-radius: ${radius}; padding: 8px; }
  .pair-box h3 { font-family: "IBM Plex Sans", sans-serif; font-size: 7.4pt; font-weight: 700; margin: 0 0 3px; text-transform: uppercase; letter-spacing: 0.06em; }
  .pair-box p { font-size: 6.8pt; color: ${muted}; margin: 0 0 8px; }
  .pair-line { border-bottom: 1px solid ${line}; height: 18px; }

  .box { border: 1px solid ${line}; border-radius: ${radius}; height: 76px; margin-top: 6px; background: repeating-linear-gradient(to bottom, transparent 0, transparent 24px, ${line} 24px, ${line} 25px); }
  .box-tall { height: 112px; }

  .scale { display: flex; gap: 6px; margin: 6px 0 12px; }
  .dot { width: 22px; height: 22px; border: 1px solid ${line}; border-radius: ${pill}; display: inline-flex; align-items: center; justify-content: center; font-family: "IBM Plex Sans", sans-serif; font-size: 7.5pt; color: ${muted}; }

  ul.reflect { margin: 4px 0 0; padding-left: 16px; font-size: 8.6pt; line-height: 1.55; }
  .support { border: 1px solid ${fg}; border-radius: ${radius}; padding: 11px 14px; font-family: "IBM Plex Sans", sans-serif; font-size: 7.8pt; line-height: 1.5; }
  .credit { font-family: "IBM Plex Sans", sans-serif; font-size: 7pt; color: ${muted}; margin-top: 8px; }

  .ftr { border-top: 1px solid ${line}; padding-top: 6px; display: flex; justify-content: space-between; font-family: "IBM Plex Sans", sans-serif; font-size: 6.4pt; letter-spacing: 0.14em; text-transform: uppercase; color: ${muted}; }
</style>
</head>
<body>

<!-- PAGE 1 -->
<section class="page">
  <div>
    <div class="hdr">
      <div class="hdr-l"><img src="data:image/jpeg;base64,${logoB64}" /><div class="brand">DISCREET</div></div>
      <div class="meta">IKIGAI WORKSHEET · ${label}<br/>KARACHI &amp; PAKISTAN</div>
    </div>
    <span class="tag">Self-Reflection Workbook</span>
    <h1>My Ikigai Reflection</h1>
    <p class="lead">Fill in the four circles, look for where they meet, notice what you already do, then try one small experiment this week.</p>

    <div class="sec">
      <div class="sec-title">01 · What I Love</div>
      <p class="sec-desc">Things you enjoy for their own sake, even if nobody pays you or notices. Think about a free afternoon.</p>
      <div class="prompt-label">Things I love doing, or learning about:</div>
      ${linesHtml(6)}
    </div>

    <div class="sec">
      <div class="sec-title">02 · What I Am Good At</div>
      <p class="sec-desc">Skills, strengths, and things you do well, from practical to personal. Think of what people ask your help with.</p>
      <div class="prompt-label">Things I am good at:</div>
      ${linesHtml(6)}
    </div>
  </div>
  <div class="ftr"><span>UNLEARN · ADD LESS · SUBTRACT MORE</span><span>PAGE 1 OF 4</span></div>
</section>

<!-- PAGE 2 -->
<section class="page">
  <div>
    <div class="hdr">
      <div class="hdr-l"><img src="data:image/jpeg;base64,${logoB64}" /><div class="brand">DISCREET</div></div>
      <div class="meta">IKIGAI WORKSHEET · ${label}<br/>PAGE 02</div>
    </div>

    <div class="sec">
      <div class="sec-title">03 · What the World Needs</div>
      <p class="sec-desc">The world can mean your home, your street in Karachi, your campus, your workplace, or a wider cause. What would be missed if it were not done?</p>
      <div class="prompt-label">Needs I notice and care about:</div>
      ${linesHtml(6)}
    </div>

    <div class="sec">
      <div class="sec-title">04 · What I Can Be Paid For</div>
      <p class="sec-desc">Work or skills someone could pay for, now or later. Include ideas you have not tried yet. Be practical and fair to yourself.</p>
      <div class="prompt-label">Things I could be paid for, or could learn to be:</div>
      ${linesHtml(6)}
    </div>
  </div>
  <div class="ftr"><span>UNLEARN · ADD LESS · SUBTRACT MORE</span><span>PAGE 2 OF 4</span></div>
</section>

<!-- PAGE 3 -->
<section class="page">
  <div>
    <div class="hdr">
      <div class="hdr-l"><img src="data:image/jpeg;base64,${logoB64}" /><div class="brand">DISCREET</div></div>
      <div class="meta">IKIGAI WORKSHEET · ${label}<br/>PAGE 03</div>
    </div>

    <div class="sec">
      <div class="sec-title">05 · Where the Circles Meet</div>
      <p class="sec-desc">Look back at your lists. Where do two or more circles touch? Write down any pairing, however rough.</p>
      <div class="pair-grid">
        <div class="pair-box"><h3>Love &amp; Good At</h3><p>From both lists</p><div class="pair-line"></div><div class="pair-line"></div><div class="pair-line"></div></div>
        <div class="pair-box"><h3>Good At &amp; Needed</h3><p>From both lists</p><div class="pair-line"></div><div class="pair-line"></div><div class="pair-line"></div></div>
        <div class="pair-box"><h3>Needed &amp; Paid For</h3><p>From both lists</p><div class="pair-line"></div><div class="pair-line"></div><div class="pair-line"></div></div>
        <div class="pair-box"><h3>Paid For &amp; Love</h3><p>From both lists</p><div class="pair-line"></div><div class="pair-line"></div><div class="pair-line"></div></div>
      </div>
      <div class="prompt-label">Anything that appears on three or four lists? Or a pattern I notice?</div>
      <div class="box"></div>
    </div>

    <div class="sec">
      <div class="sec-title">06 · What I Am Already Doing That Feels Like This</div>
      <p class="sec-desc">You may not need to start something new. Look through your ordinary week for absorbing or useful moments.</p>
      <div class="prompt-label">Moments in my week when time passes easily, or I feel useful:</div>
      <div class="box box-tall"></div>
      <div class="prompt-label" style="margin-top:12px;">Which of these could I do a little more of?</div>
      <div class="box"></div>
    </div>
  </div>
  <div class="ftr"><span>UNLEARN · ADD LESS · SUBTRACT MORE</span><span>PAGE 3 OF 4</span></div>
</section>

<!-- PAGE 4 -->
<section class="page">
  <div>
    <div class="hdr">
      <div class="hdr-l"><img src="data:image/jpeg;base64,${logoB64}" /><div class="brand">DISCREET</div></div>
      <div class="meta">IKIGAI WORKSHEET · ${label}<br/>PAGE 04</div>
    </div>

    <div class="sec">
      <div class="sec-title">07 · One Small Experiment This Week</div>
      <p class="sec-desc">Pick one small thing that is easy to try, takes a few hours at most, and can be undone.</p>
      <div class="prompt-label">My experiment, and when I will do it:</div>
      <div class="box" style="height:56px;"></div>
      <div class="prompt-label" style="margin-top:12px;">Before: how meaningful does my week feel right now? (1 = Not at all · 10 = Very)</div>
      ${scaleHtml()}
      <div class="prompt-label">After: how did the experiment feel? (1 = Flat · 10 = Meaningful)</div>
      ${scaleHtml()}
      <div class="prompt-label">What did I notice? What do I want to repeat, change, or drop?</div>
      <div class="box"></div>
    </div>

    <div class="sec">
      <div class="sec-title">When You Are Done · A Moment to Reflect</div>
      <ul class="reflect">
        <li>Which circle was easiest to fill in, and which was hardest? What does that tell you?</li>
        <li>Did anything on your lists surprise you?</li>
        <li>Is there something you have put off because it does not look like a proper job or goal?</li>
        <li>What would a small, gentle step toward one of your overlaps look like?</li>
        <li>Is there a part of this you would like to talk through with a friend, mentor, or counsellor?</li>
      </ul>
    </div>

    <div class="support">
      <strong>If things feel heavier than a worksheet can hold (Karachi &amp; Pakistan):</strong><br/>
      These are self-reflection tools, not therapy. If you are struggling, please reach out to someone you trust or a local support line:<br/>
      <strong>Umang Pakistan (24/7 Mental Health):</strong> 0311-7786264 &nbsp;·&nbsp;
      <strong>Rozan Helpline:</strong> 0800-22444<br/>
      <strong>Emergency (Karachi / Pakistan):</strong> 15 (Police) · 115 (Edhi) · 1122 (Rescue) &nbsp;·&nbsp;
      <strong>International:</strong> findahelpline.com
    </div>
    <p class="credit">Worksheet structure adapted with credit from <strong>selfgrowth.org</strong> (My ikigai reflection). Rebuilt from scratch for D I S C R E E T (growth-discreet.vercel.app) with Karachi &amp; Pakistan context.</p>
  </div>
  <div class="ftr"><span>UNLEARN · ADD LESS · SUBTRACT MORE</span><span>PAGE 4 OF 4</span></div>
</section>

</body>
</html>`
}

function render(mode) {
  return new Promise((res, rej) => {
    const htmlPath = resolve(SCRATCH, `ikigai-ws-${mode}.html`)
    const outPdf = resolve(OUT_DIR, `discreet-ikigai-worksheet-${mode}.pdf`)
    writeFileSync(htmlPath, buildHtml(mode), 'utf8')
    const p = spawn(CHROME, [
      '--headless=new', '--disable-gpu', '--no-sandbox', '--print-to-pdf-no-header',
      '--print-to-pdf=' + outPdf, 'file:///' + htmlPath.replace(/\\/g, '/'),
    ])
    p.on('close', (code) => {
      if (code === 0) {
        console.log(`Generated ${outPdf} (${statSync(outPdf).size} bytes)`)
        res()
      } else {
        rej(new Error(`Chrome exit ${code} for ${mode}`))
      }
    })
  })
}

await render('sun')
await render('moon')
