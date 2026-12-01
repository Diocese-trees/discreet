import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHead, ArrowLink, Reveal } from '../components/UI'
import { asset } from '../lib/asset'

/* The hall. Twenty seats: fifteen held by the highest pedigree Pakistan
   has produced across code, design, business, music, art, literature and
   startup, four still open, one in the center reserved for the reader. */
type Seat = {
  n: string
  name: string
  tag: string
  years?: string
  photo?: string
  alt?: string
  plate?: string
  feat: string
}

const foundations: Seat[] = [
  {
    n: 'F1', tag: 'THE SCIENTIST', name: 'DR. ABDUS SALAM', years: '1926 to 1996',
    photo: asset('/plates/hero-abdus-salam.jpg'),
    alt: 'Dr. Abdus Salam, theoretical physicist and Nobel laureate',
    feat: 'First Pakistani Nobel laureate in science; unified two of nature’s forces.',
  },
  {
    n: 'F2', tag: 'THE SOCIAL WORKER', name: 'ABDUL SATTAR EDHI', years: '1928 to 2016',
    photo: asset('/plates/hero-edhi.jpg'),
    alt: 'Abdul Sattar Edhi, founder of the Edhi Foundation',
    feat: 'Built the world’s largest volunteer ambulance network from one room in Karachi.',
  },
  {
    n: 'F3', tag: 'THE INNOVATOR', name: 'ASMA JAHANGIR', years: '1952 to 2018',
    photo: asset('/plates/hero-asma-jahangir.jpg'),
    alt: 'Asma Jahangir, human rights lawyer',
    feat: 'Built Pakistan’s legal-aid machinery where none existed; a bar no woman had held.',
  },
  {
    n: 'F4', tag: 'THE PROGRAMMER', name: 'ARFA KARIM', years: '1995 to 2012',
    photo: asset('/plates/hero-arfa-karim.jpg'),
    alt: 'Arfa Karim, the youngest Microsoft Certified Professional',
    feat: 'Youngest Microsoft Certified Professional in the world at nine, from Faisalabad.',
  },
]

const genZ: Seat[] = [
  { n: '01', tag: 'CODE', name: 'SUMAIL HASSAN', photo: asset('/plates/hero-sumail.jpg'), alt: 'Sumail Hassan, Dota 2 world champion', feat: 'Won The International at sixteen; the youngest millionaire in esports history.' },
  { n: '02', tag: 'ADVENTURE', name: 'SHEHROZE KASHIF', photo: asset('/plates/hero-shehroze.jpg'), alt: 'Shehroze Kashif, mountaineer', feat: 'Youngest Pakistani on Everest and K2; multiple world records above 8,000 metres.' },
  { n: '03', tag: 'STARTUP', name: 'KARISHMA ALI', plate: 'KA', feat: 'Forbes 30 Under 30; built Chitral’s first women’s football club and a mountain brand.' },
  { n: '04', tag: 'MUSIC', name: 'HASAN RAHEEM', plate: 'HR', feat: 'Peshawar’s R&B voice; the most-streamed independent artist of his generation.' },
  { n: '05', tag: 'CODE', name: 'ARFA KARIM', photo: asset('/plates/hero-arfa-karim.jpg'), alt: 'Arfa Karim, the youngest Microsoft Certified Professional', feat: 'MCP at nine. The proof that a Pakistani child stands on a global technical floor.' },
]

const millennials: Seat[] = [
  { n: '06', tag: 'DESIGN', name: 'SANKI KING', photo: asset('/plates/hero-sanki-king.jpg'), alt: 'Sanki King, graffiti artist', feat: 'Karachi’s graffiti pioneer; calligraffiti that took Pakistani street art global.' },
  { n: '07', tag: 'LITERATURE', name: 'FATIMA BHUTTO', photo: asset('/plates/hero-fatima-bhutto.jpg'), alt: 'Fatima Bhutto, author', feat: 'Author of The Shadow of the Crescent Moon; longlisted for the Women’s Prize.' },
  { n: '08', tag: 'MUSIC', name: 'ATIF ASLAM', photo: asset('/plates/hero-atif-aslam.jpg'), alt: 'Atif Aslam, singer', feat: 'One of the most-streamed South Asian voices of the century; across film and Coke Studio.' },
  { n: '09', tag: 'TECH', name: 'TANIA AIDRUS', photo: asset('/plates/hero-tania-aidrus.jpg'), alt: 'Tania Aidrus, technology executive', feat: 'Led the Digital Pakistan initiative; built payments and health tech across continents.' },
  { n: '10', tag: 'STARTUP', name: 'KALSOOM LAKHANI', plate: 'KL', feat: 'Founded Invest2Innovate; backed the country’s earliest startup pipeline.' },
]

const genX: Seat[] = [
  { n: '11', tag: 'ART', name: 'SHAHZIA SIKANDER', plate: 'SS', feat: 'MacArthur Fellow; reinvented the Indo-Persian miniature for the world stage.' },
  { n: '12', tag: 'LITERATURE', name: 'NADEEM ASLAM', photo: asset('/plates/hero-nadeem-aslam.jpg'), alt: 'Nadeem Aslam, novelist', feat: 'Maps for Lost Lovers; named among Granta’s Best of Young British Novelists.' },
  { n: '13', tag: 'MUSIC', name: 'RAHAT FATEH ALI KHAN', photo: asset('/plates/hero-rahat.jpg'), alt: 'Rahat Fateh Ali Khan, qawwali vocalist', feat: 'Carried the qawwali line of Nusrat Fateh Ali Khan to global film and charts.' },
  { n: '14', tag: 'BUSINESS', name: 'MONIS RAHMAN', plate: 'MR', feat: 'Founded rozee.pk; scaled Pakistan’s online job economy and early internet exits.' },
  { n: '15', tag: 'SCULPTURE', name: 'AMIN GULGEE', photo: asset('/plates/hero-amin-gulgee.jpg'), alt: 'Amin Gulgee, sculptor', feat: 'Bronze sculptor; decades of monumental commissions in copper and calligraphy.' },
]

function HallCard({ s }: { s: Seat }) {
  return (
    <article className="hall-card">
      {s.photo ? (
        <div className="hall-photo">
          <img src={s.photo} alt={s.alt ?? s.name} loading="lazy" decoding="async" />
        </div>
      ) : (
        <div className="hall-plate" aria-label={`Portrait of ${s.name} pending`}>
          <span className="display">{s.plate}</span>
        </div>
      )}
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="mono-label faint">{s.n}</span>
          <span className="mono-label">{s.tag}</span>
        </div>
        <h3 className="display hall-name">{s.name}</h3>
        {s.years && <div className="hall-years">{s.years}</div>}
      </div>
      <p className="hall-feat">{s.feat}</p>
    </article>
  )
}

function GenRow({ label, sub, seats }: { label: string; sub: string; seats: Seat[] }) {
  return (
    <Reveal>
      <div className="hall-rowhead">
        <span className="mono-label">{label}</span>
        <span className="mono-label faint">{sub}</span>
      </div>
      <div className="hall-grid">
        {seats.map((s) => <HallCard key={s.n} s={s} />)}
      </div>
    </Reveal>
  )
}

export default function Heroes() {
  return (
    <>
      <PageHead
        n="05"
        kicker="THE HALL OF HEROES / THE BAR WE INTEND TO MATCH"
        title={<>THE<br />HEROES.</>}
        lede={
          <>
            DISCREET’s major goal is parity: to achieve the feats once achieved by heroes. Twenty seats stand in this hall. Fifteen are held. Four are still open. One, in the center, is reserved for you.
          </>
        }
        ghost="THE FEAT IS THE STANDARD."
      />

      {/* the foundations: the four the goal is named after */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="hall-rowhead">
              <span className="mono-label">THE FOUNDATIONS / 04</span>
              <span className="mono-label faint">THE GOAL IS NAMED AFTER THEM</span>
            </div>
            <div className="hall-grid hall-grid--4">
              {foundations.map((s) => <HallCard key={s.n} s={s} />)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* the hall: fifteen seats across three generations */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(30px, 4vw, 54px)' }}>
          <GenRow label="GEN Z / 05 SEATS" sub="B. 1997 ONWARD" seats={genZ} />
          <GenRow label="MILLENNIALS / 05 SEATS" sub="B. 1981 to 1996" seats={millennials} />
          <GenRow label="GEN X / 05 SEATS" sub="B. 1965 to 1980" seats={genX} />
        </div>
      </section>

      {/* the open row: four question marks and the seat that is yours */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="hall-rowhead">
              <span className="mono-label">THE OPEN ROW / 05 SEATS</span>
              <span className="mono-label faint">FOUR UNWRITTEN · ONE RESERVED</span>
            </div>
            <div className="hall-grid">
              {['16', '17'].map((n) => <OpenSeat key={n} n={n} />)}
              <YouCard />
              {['19', '20'].map((n) => <OpenSeat key={n} n={n} />)}
            </div>
          </Reveal>

          <div className="flex flex-wrap gap-3" style={{ marginTop: 30 }}>
            <ArrowLink to="/roadmap" solid>Claim the center seat</ArrowLink>
            <ArrowLink to="/mission-vision-goal">Back to the goal</ArrowLink>
          </div>
        </div>
      </section>

      {/* restated, once */}
      <section className="section" style={{ paddingBlock: 0 }}>
        <div className="relative" style={{ minHeight: 'min(56vh, 480px)', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#000', color: '#fff' }}>
          <div className="wrap relative" style={{ paddingBlock: 'clamp(48px,6vw,80px)' }}>
            <span className="mono-label" style={{ color: '#9e9e9e' }}>THE MAJOR GOAL / RESTATED</span>
            <h2 className="display" style={{ fontSize: 'clamp(2rem,4.4vw,4.2rem)', marginTop: 16, maxWidth: 900, lineHeight: .94 }}>
              NOT TO ADMIRE THE HEROES.<br />
              TO <span className="outline-fg" style={{ WebkitTextStrokeColor: '#fff' }}>MATCH</span> THEM.
            </h2>
            <div className="flex flex-wrap gap-3" style={{ marginTop: 24 }}>
              <Link to="/roadmap" className="btn" style={{ borderColor: 'rgba(255,255,255,.3)', color: '#fff' }}>
                GET YOUR ROADMAP <ArrowRight size={15} strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function OpenSeat({ n }: { n: string }) {
  return (
    <article className="hall-card hall-q">
      <div className="hall-plate hall-plate--q" aria-hidden="true">
        <span className="display">?</span>
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="mono-label faint">{n}</span>
          <span className="mono-label">OPEN SEAT</span>
        </div>
        <h3 className="display hall-name">UNWRITTEN</h3>
      </div>
      <p className="hall-feat">The next name in this row is not decided yet. It could be yours.</p>
    </article>
  )
}

function YouCard() {
  return (
    <article className="hall-card hall-you">
      <div className="hall-plate hall-plate--you" aria-hidden="true">
        <span className="display">YOU</span>
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="mono-label">SEAT 18</span>
          <span className="mono-label">RESERVED</span>
        </div>
        <h3 className="display hall-name" style={{ fontSize: 'clamp(1.4rem, 2vw, 2rem)' }}>BE YOUR OWN HERO.</h3>
        <div className="hall-years" style={{ opacity: .7 }}>~yourself</div>
      </div>
      <p className="hall-feat">The center seat is not empty. It is held for the reader: the person this whole hall is built to provoke.</p>
    </article>
  )
}
