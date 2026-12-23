export interface MentorRecord {
  id: string
  name: string
  initials: string
  domain: string
  role: string
  heroQuote: string
  heroQuoteAuthor: string
  linkedinUrl: string
  imageUrl?: string
  status: 'active' | 'vacated'
}

export const mentorsRoster: MentorRecord[] = [
  {
    id: 'usama-akhtar',
    name: 'Usama Akhtar',
    initials: 'UA',
    domain: 'Leadership & Ownership',
    role: 'Mentor · Volunteerism & Operations',
    heroQuote: 'We are what we repeatedly do; excellence is a habit, not an act.',
    heroQuoteAuthor: 'Marcus Aurelius',
    linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Usama%20Akhtar%20Karachi',
    status: 'active',
  },
  {
    id: 'dheeraj-maheshwari',
    name: 'Dheeraj Maheshwari',
    initials: 'DM',
    domain: 'Self-Pillar Review',
    role: 'Mentor · 1-to-1 Consultancy',
    heroQuote: 'An unexamined life is not worth living.',
    heroQuoteAuthor: 'Socrates',
    linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Dheeraj%20Maheshwari',
    status: 'active',
  },
  {
    id: 'sushil-kumar-chellani',
    name: 'Sushil Kumar Chellani',
    initials: 'SC',
    domain: 'Ikigai & Reflection',
    role: 'Master of Yang · Mentor',
    heroQuote: 'He who knows others is wise; he who knows himself is enlightened.',
    heroQuoteAuthor: 'Siddhartha',
    linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Sushil%20Kumar%20Chellani',
    status: 'active',
  },
  {
    id: 'muhammad-ali',
    name: 'Muhammad Ali',
    initials: 'MA',
    domain: 'Brand Strategy',
    role: 'Mentor · Positioning & Narrative',
    heroQuote: 'Supreme excellence consists of breaking the resistance without fighting.',
    heroQuoteAuthor: 'Sun Tzu',
    linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Muhammad%20Ali%20Advegen',
    status: 'active',
  },
  {
    id: 'abdullah-ai-baithak',
    name: 'Abdullah',
    initials: 'AB',
    domain: 'Agentic AI & Workflows',
    role: 'Mentor · AI Baithak Lead',
    heroQuote: 'Seek clarity in structure, and complexity becomes solvable.',
    heroQuoteAuthor: 'Al-Khwarizmi',
    linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Abdullah%20AI%20Baithak',
    status: 'active',
  },
  {
    id: 'awais-fahad',
    name: 'Awais Fahad',
    initials: 'AF',
    domain: 'Brand & Visual Craft',
    role: 'Mentor · Brand Designer',
    heroQuote: 'Simplicity and honesty outlast every ornament.',
    heroQuoteAuthor: 'Diogenes',
    linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Awais%20Fahad',
    status: 'active',
  },
  {
    id: 'umama-jamal',
    name: 'Umama Jamal',
    initials: 'UJ',
    domain: 'Strategy & Review',
    role: 'Mentor · Council Practitioner',
    heroQuote: 'In the midst of winter, I found there was within me an invincible summer.',
    heroQuoteAuthor: 'Albert Camus',
    linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Umama%20Jamal',
    status: 'active',
  },
  {
    id: 'abdul-hadi',
    name: 'Abdul Hadi Lakhpatwala',
    initials: 'AH',
    domain: 'Profile & Narrative',
    role: 'Master of Gray · Council Lead',
    heroQuote: 'Write what is true, even when the room prefers comfort.',
    heroQuoteAuthor: 'Mirza Ghalib',
    linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Abdul%20Hadi%20Lakhpatwala',
    status: 'active',
  },
]

export const vacatedSeats = [
  { id: 'vacated-01', label: 'VACATED SEAT · 01', plate: '?' },
  { id: 'vacated-02', label: 'VACATED SEAT · 02', plate: '?' },
  { id: 'vacated-03', label: 'VACATED SEAT · 03', plate: '?' },
]
