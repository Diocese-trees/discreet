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
    n: 'F1', tag: 'THE SCIENTIST', name: 'DR. ABDUS SALAM', years: '1926 to 1996',
    photo: asset('/plates/hero-abdus-salam.jpg'),
    alt: 'Dr. Abdus Salam, theoretical physicist and Nobel laureate',
    feat: 'First Pakistani Nobel laureate in science; unified two of nature’s forces.',
  },
  {
    n: 'F2', tag: 'THE HUMANITARIAN', name: 'ANSAR BURNEY',
    plate: 'AB',
    feat: 'Human rights advocate and founder of the Ansar Burney Trust; champion for prisoners and missing persons.',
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

export const genZ: Seat[] = [
  { n: '01', tag: 'CODE', name: 'SUMAIL HASSAN', photo: asset('/plates/hero-sumail.jpg'), alt: 'Sumail Hassan, Dota 2 world champion', feat: 'Won The International at sixteen; the youngest millionaire in esports history.' },
  { n: '02', tag: 'ADVENTURE', name: 'SHEHROZE KASHIF', photo: asset('/plates/hero-shehroze.jpg'), alt: 'Shehroze Kashif, mountaineer', feat: 'Youngest Pakistani on Everest and K2; multiple world records above 8,000 metres.' },
  { n: '03', tag: 'STARTUP', name: 'KARISHMA ALI', plate: 'KA', feat: 'Forbes 30 Under 30; built Chitral’s first women’s football club and a mountain brand.' },
  { n: '04', tag: 'MUSIC', name: 'HASAN RAHEEM', plate: 'HR', feat: 'Peshawar’s R&B voice; the most-streamed independent artist of his generation.' },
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

export const millennials: Seat[] = [
  { n: '06', tag: 'DESIGN', name: 'SANKI KING', photo: asset('/plates/hero-sanki-king.jpg'), alt: 'Sanki King, graffiti artist', feat: 'Karachi’s graffiti pioneer; calligraffiti that took Pakistani street art global.' },
  { n: '07', tag: 'LITERATURE', name: 'FATIMA BHUTTO', photo: asset('/plates/hero-fatima-bhutto.jpg'), alt: 'Fatima Bhutto, author', feat: 'Author of The Shadow of the Crescent Moon; longlisted for the Women’s Prize.' },
  { n: '08', tag: 'MUSIC', name: 'ATIF ASLAM', photo: asset('/plates/hero-atif-aslam.jpg'), alt: 'Atif Aslam, singer', feat: 'One of the most-streamed South Asian voices of the century; across film and Coke Studio.' },
  { n: '09', tag: 'TECH', name: 'TANIA AIDRUS', photo: asset('/plates/hero-tania-aidrus.jpg'), alt: 'Tania Aidrus, technology executive', feat: 'Led the Digital Pakistan initiative; built payments and health tech across continents.' },
  { n: '10', tag: 'STARTUP', name: 'KALSOOM LAKHANI', plate: 'KL', feat: 'Founded Invest2Innovate; backed the country’s earliest startup pipeline.' },
]

export const genX: Seat[] = [
  { n: '11', tag: 'ART', name: 'SHAHZIA SIKANDER', plate: 'SS', feat: 'MacArthur Fellow; reinvented the Indo-Persian miniature for the world stage.' },
  { n: '12', tag: 'LITERATURE', name: 'NADEEM ASLAM', photo: asset('/plates/hero-nadeem-aslam.jpg'), alt: 'Nadeem Aslam, novelist', feat: 'Maps for Lost Lovers; named among Granta’s Best of Young British Novelists.' },
  { n: '13', tag: 'MUSIC', name: 'RAHAT FATEH ALI KHAN', photo: asset('/plates/hero-rahat.jpg'), alt: 'Rahat Fateh Ali Khan, qawwali vocalist', feat: 'Carried the qawwali line of Nusrat Fateh Ali Khan to global film and charts.' },
  { n: '14', tag: 'BUSINESS', name: 'MONIS RAHMAN', plate: 'MR', feat: 'Founded rozee.pk; scaled Pakistan’s online job economy and early internet exits.' },
  { n: '15', tag: 'SCULPTURE', name: 'AMIN GULGEE', photo: asset('/plates/hero-amin-gulgee.jpg'), alt: 'Amin Gulgee, sculptor', feat: 'Bronze sculptor; decades of monumental commissions in copper and calligraphy.' },
]

