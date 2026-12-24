import { asset } from '../lib/asset'

/* The hall roster lives here so the page and the command palette share
   one source without importing each other's chunks. */
export type Seat = {
  n: string
  name: string
  tag: string
  years?: string
  photo?: string
  alt?: string
  plate?: string
  feat: string
}

export const foundations: Seat[] = [
  {
    n: 'F1', tag: 'BIRTH OF PAKISTAN', name: 'JAMSHED NUSSERWANJEE MEHTA', years: '1886 to 1952',
    plate: 'JN',
    feat: 'Revered civic leader and architect of modern Karachi; remembered as Jamshed Bhai for selfless public service.',
  },
  {
    n: 'F2', tag: 'GEN X', name: 'NAZIA HASSAN', years: '1965 to 2000',
    plate: 'NH',
    feat: 'Pioneering pop singer-songwriter, lawyer, and UNICEF activist hailed as the Queen of South Asian Pop.',
  },
  {
    n: 'F3', tag: 'GEN Z', name: 'AITZAZ HASAN', years: '1998 to 2014',
    plate: 'AH',
    feat: 'Fifteen-year-old student from Hangu who stopped a suicide bomber at his school gate to save hundreds.',
  },
  {
    n: 'F4', tag: 'UNDEFIABLE ACT', name: 'ARFA KARIM', years: '1995 to 2012',
    photo: asset('/plates/hero-arfa-karim.jpg'),
    alt: 'Arfa Karim, the youngest Microsoft Certified Professional',
    feat: 'Youngest Microsoft Certified Professional in the world at nine, from Faisalabad.',
  },
]

export const genZ: Seat[] = [
  { n: '01', tag: 'CODE', name: 'SUMAIL HASSAN', photo: asset('/plates/hero-sumail.jpg'), alt: 'Sumail Hassan, Dota 2 world champion', feat: 'Won The International at sixteen; the youngest millionaire in esports history.' },
  { n: '02', tag: 'ADVENTURE', name: 'SHEHROZE KASHIF', photo: asset('/plates/hero-shehroze.jpg'), alt: 'Shehroze Kashif, mountaineer', feat: 'Youngest Pakistani on Everest and K2; multiple world records above 8,000 metres.' },
  { n: '03', tag: 'STARTUP', name: 'KARISHMA ALI', plate: 'KA', feat: 'Forbes 30 Under 30; built Chitral’s first women’s football club and a mountain brand.' },
  { n: '04', tag: 'MUSIC', name: 'NAZIA HASSAN', plate: 'NH', feat: 'Pioneering Pakistani pop singer-songwriter, lawyer, and UNICEF activist.' },
  { n: '05', tag: 'TENTATIVE', name: 'RESERVED SEAT', plate: '??', feat: 'Tentative seat held open for non-controversial, unanimously respected figures.' },
]

export const legacyMentions: Seat[] = [
  { n: 'L1', tag: 'LEGACY THOUGHT', name: 'SIDDHARTHA', plate: 'SG', feat: 'Clarity through stillness, detachment from noise, and direct observation.' },
  { n: 'L2', tag: 'LEGACY THOUGHT', name: 'MARCUS AURELIUS', plate: 'MA', feat: 'Self-governance under pressure; duty without theatrical complaint.' },
  { n: 'L3', tag: 'LEGACY THOUGHT', name: 'SOCRATES', plate: 'SC', feat: 'Relentless questioning; stripping borrowed assumptions down to truth.' },
  { n: 'L4', tag: 'LEGACY THOUGHT', name: 'DIOGENES', plate: 'DG', feat: 'Refusal of hollow status, comfort theatre, and performed authority.' },
  { n: 'L5', tag: 'LEGACY THOUGHT', name: 'ALBERT CAMUS', plate: 'AC', feat: 'Building meaning and moving forward with lucidity in an absurd world.' },
  { n: 'L6', tag: 'SCIENCE & MATH', name: 'AL-KHWARIZMI', plate: 'AK', feat: 'Father of algebra and algorithms; turned abstract reasoning into repeatable systems.' },
  { n: 'L7', tag: 'SCIENCE & MEDICINE', name: 'IBN SINA', plate: 'IS', feat: 'Polymath whose Canon of Medicine shaped empirical inquiry for centuries.' },
  { n: 'L8', tag: 'EXPLORATION', name: 'IBN BATTUTA', plate: 'IB', feat: 'Mapped the known world firsthand over thirty years of relentless curiosity.' },
  { n: 'L9', tag: 'STRATEGY', name: 'ALEXANDER THE GREAT', plate: 'AG', feat: 'Audacious ambition and decisive movement across uncharted frontiers.' },
  { n: 'L10', tag: 'STRATEGY', name: 'SUN TZU', plate: 'ST', feat: 'Winning before the battle starts through clarity, timing, and restraint.' },
]

export type DomainGroup = {
  code: string
  domain: string
  members: Seat[]
}

export const domainDirectory: DomainGroup[] = [
  {
    code: 'D-01',
    domain: 'MUSIC',
    members: [
      { n: 'M1', tag: 'MUSIC', name: 'NOOR JEHAN', plate: 'NJ', feat: 'Legendary playback singer and actress honored as Malika-e-Tarannum.' },
      { n: 'M2', tag: 'MUSIC', name: 'ABIDA PARVEEN', plate: 'AP', feat: 'Revered Sufi vocalist carrying Shah Latif, Bulleh Shah, and Sachal Sarmast worldwide.' },
      { n: 'M3', tag: 'MUSIC', name: 'MAI DHAI', plate: 'MD', feat: 'Desert folk vocalist from Tharparkar bringing Sindhi traditions to global stages.' },
      { n: 'M4', tag: 'MUSIC', name: 'SHEHZAD ROY', plate: 'SR', feat: 'Musician and humanitarian reforming public schools through Zindagi Trust.' },
      { n: 'M5', tag: 'MUSIC', name: 'HADIQA KIANI', plate: 'HK', feat: 'Pop and Sufi fusion pioneer leading large-scale disaster relief campaigns.' },
      { n: 'M6', tag: 'MUSIC', name: 'ALI GUL PIR', plate: 'AG', photo: '/heroes/ali-gul-pir.png', feat: 'Satirist and rapper turning sharp everyday observation into cultural commentary.' },
      { n: 'P1', tag: 'PERFORMANCE', name: 'MOIN AKHTAR', plate: 'MA', photo: '/heroes/moin-akhtar.jpg', years: '1950 to 2011', feat: 'Legendary actor, comedian, and host who shaped Pakistani television, stage, and satire with unmatched range and dignity.' },
      { n: 'P2', tag: 'ACTING', name: 'ALYY KHAN', plate: 'AK', photo: '/heroes/alyy-khan.jpg', years: 'B. 1968', feat: 'British-Pakistani actor spanning Hollywood, Bollywood, and Pakistani cinema across A Mighty Heart, Don 2, Actor in Law, The Serpent, and Shantaram.' },
      { n: 'P3', tag: 'REPRESENTATION', name: 'ERICA ROBIN', plate: 'ER', photo: '/heroes/erica-robin.jpg', feat: 'Pakistani fashion model, public figure, and First Miss Universe Pakistan 2023 challenging stereotypes and amplifying South Asian representation.' },
      { n: 'P4', tag: 'ART & ACTIVISM', name: 'SHEEMA KERMANI', plate: 'SK', photo: '/heroes/sheema-kermani.jpg', feat: 'Pioneering classical dancer, founder of Tehrik-e-Niswan (1979), and Pride of Performance (2023) honoree championing women and cultural freedom.' },
      { n: 'P5', tag: 'LAW & POETRY', name: 'WAHEED NOOR', plate: 'WN', photo: '/heroes/waheed-noor.jpg', feat: 'Lawyer, human rights activist from Lyari, Karachi, and Urdu/Balochi poet, author of Sukoot Bol Para.' },
    ],
  },
  {
    code: 'D-02',
    domain: 'ART & IMAGERY',
    members: [
      { n: 'A1', tag: 'ART', name: 'SADEQUAIN', plate: 'SQ', feat: 'Master calligrapher and muralist whose monumental works define modern Pakistani art.' },
      { n: 'A2', tag: 'ART', name: 'BABAR MANGI', plate: 'BM', feat: 'Independent Sindhi hip-hop artist and visual storyteller fusing language and imagery.' },
      { n: 'A3', tag: 'ART', name: 'GULABO', plate: 'GB', feat: 'Pending exact Wikipedia/Wikimedia verification before locking final portrait.' },
    ],
  },
  {
    code: 'D-03',
    domain: 'LITERATURE',
    members: [
      { n: 'LT1', tag: 'LITERATURE', name: 'SAADAT HASAN MANTO', plate: 'SM', feat: 'Unflinching short-story writer who exposed human truth without sentimentality.' },
      { n: 'LT2', tag: 'LITERATURE', name: 'MIR TAQI MIR', plate: 'MM', feat: 'Eighteenth-century master of Urdu ghazal known for emotional precision.' },
      { n: 'LT3', tag: 'LITERATURE', name: 'ASADULLAH KHAN GHALIB', plate: 'MG', feat: 'Defining Urdu and Persian poet whose wit and philosophy remain unmatched.' },
      { n: 'LT4', tag: 'LITERATURE', name: 'HAFIZ JALANDHARI', plate: 'HJ', feat: 'Poet celebrated for classical lyricism and writing the lyrics of Qaumi Taranah.' },
      { n: 'LT5', tag: 'LITERATURE', name: 'SHAH ABDUL LATIF BHITTAI', plate: 'SL', feat: 'Sindhi Sufi mystic and poet whose verses live in the Shah Jo Risalo.' },
      { n: 'LT6', tag: 'LITERATURE', name: 'BULLEH SHAH', plate: 'BS', feat: 'Punjabi Sufi poet challenging rigid authority through timeless kafis.' },
      { n: 'LT7', tag: 'LITERATURE', name: 'SACHAL SARMAST', plate: 'SS', feat: 'Eighteenth-century mystic poet writing in seven languages on unity and love.' },
    ],
  },
  {
    code: 'D-04',
    domain: 'SOCIAL CHANGE & CIVIC LEADERSHIP',
    members: [
      { n: 'C1', tag: 'SOCIAL ENT.', name: 'IQBAL MASIH', plate: 'IM', feat: 'Child laborer turned anti-slavery activist who sparked global youth advocacy.' },
      { n: 'C2', tag: 'CHANGE', name: 'KHAN ABDUL GHAFFAR KHAN', plate: 'BK', feat: 'Founder of the nonviolent Khudai Khidmatgar movement and champion of education.' },
      { n: 'C3', tag: 'CHANGE', name: 'SALMAN TASEER', plate: 'ST', feat: 'Former Governor of Punjab remembered for fearless advocacy for minority rights.' },
      { n: 'C4', tag: 'LEADERSHIP', name: 'S.P. SINGHA', plate: 'SP', feat: 'Speaker of the Punjab Assembly whose decisive casting vote shaped history in 1947.' },
      { n: 'C5', tag: 'RESILIENCE', name: 'MOIN KHAN', plate: 'MK', feat: 'Solo cross-continental motorcyclist and storyteller showcasing Pakistan worldwide.' },
    ],
  },
  {
    code: 'D-05',
    domain: 'TECH & SCIENCE',
    members: [
      { n: 'TS1', tag: 'ASTROPHYSICS', name: 'NERGIS MAVALVALA', plate: 'NM', feat: 'MIT astrophysicist who helped achieve the first direct detection of gravitational waves.' },
      { n: 'TS2', tag: 'PHYSICS', name: 'DR. ABDUS SALAM', photo: asset('/plates/hero-abdus-salam.jpg'), alt: 'Dr. Abdus Salam, theoretical physicist', feat: 'First Pakistani Nobel laureate in science; unified two fundamental forces of nature.' },
    ],
  },
]

export const millennials: Seat[] = [
  { n: '06', tag: 'DESIGN', name: 'SANKI KING', photo: asset('/plates/hero-sanki-king.jpg'), alt: 'Sanki King, graffiti artist', feat: 'Karachi’s graffiti pioneer; calligraffiti that took Pakistani street art global.' },
  { n: '07', tag: 'LITERATURE', name: 'SHAH ABDUL LATIF BHITTAI', plate: 'SL', feat: 'Sindhi Sufi mystic and poet; author of the timeless Shah Jo Risalo.' },
  { n: '08', tag: 'MUSIC', name: 'ATIF ASLAM', photo: asset('/plates/hero-atif-aslam.jpg'), alt: 'Atif Aslam, singer', feat: 'One of the most-streamed South Asian voices of the century; across film and Coke Studio.' },
  { n: '09', tag: 'TECH', name: 'TANIA AIDRUS', photo: asset('/plates/hero-tania-aidrus.jpg'), alt: 'Tania Aidrus, technology executive', feat: 'Led the Digital Pakistan initiative; built payments and health tech across continents.' },
  { n: '10', tag: 'STARTUP', name: 'KALSOOM LAKHANI', plate: 'KL', feat: 'Founded Invest2Innovate; backed the country’s earliest startup pipeline.' },
]

export const genX: Seat[] = [
  { n: '11', tag: 'ART', name: 'SHAHZIA SIKANDER', plate: 'SS', feat: 'MacArthur Fellow; reinvented the Indo-Persian miniature for the world stage.' },
  { n: '12', tag: 'LITERATURE', name: 'NADEEM ASLAM', photo: asset('/plates/hero-nadeem-aslam.jpg'), alt: 'Nadeem Aslam, novelist', feat: 'Maps for Lost Lovers; named among Granta’s Best of Young British Novelists.' },
  { n: '13', tag: 'MUSIC', name: 'NOOR JEHAN', plate: 'NJ', feat: 'Legendary playback singer and actress honored as Malika-e-Tarannum.' },
  { n: '14', tag: 'BUSINESS', name: 'MONIS RAHMAN', plate: 'MR', feat: 'Founded rozee.pk; scaled Pakistan’s online job economy and early internet exits.' },
  { n: '15', tag: 'SCULPTURE', name: 'AMIN GULGEE', photo: asset('/plates/hero-amin-gulgee.jpg'), alt: 'Amin Gulgee, sculptor', feat: 'Bronze sculptor; decades of monumental commissions in copper and calligraphy.' },
]

