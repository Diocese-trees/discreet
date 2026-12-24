import { asset } from '../lib/asset'

export type PageMeta = { n: string; path: string; label: string; desc: string }

export const pages: PageMeta[] = [
  { n: '01', path: '/', label: 'Home', desc: 'What is D I S C R E E T' },
  { n: '02', path: '/why-discreet', label: 'Why', desc: 'The Unlearn Doctrine' },
  { n: '03', path: '/mission-vision-goal', label: 'Mission', desc: 'Mission, Vision & Goal' },
  { n: '04', path: '/who-is-it-for', label: 'Who', desc: 'The Four Arenas' },
  { n: '05', path: '/heroes', label: 'Heroes', desc: 'The Hall of Heroes' },
  { n: '06', path: '/master-of-gray', label: 'Gray', desc: 'A Portfolio in Two Halves' },
  { n: '07', path: '/master-of-yin', label: 'Yin', desc: 'Form, Silence & Identity' },
  { n: '08', path: '/master-of-yang', label: 'Yang', desc: 'Action, Ikigai & Momentum' },
  { n: '09', path: '/mentors', label: 'Mentors', desc: 'The Mentors Council' },
  { n: '10', path: '/partners-brands', label: 'Partners', desc: 'Partners & Ecosystem Brands' },
  { n: '11', path: '/projects-impact', label: 'Projects', desc: 'Projects & Our Impact' },
  { n: '12', path: '/roadmap', label: 'Roadmap', desc: 'Get Your Roadmap' },
  { n: '13', path: '/ikigai', label: 'Ikigai', desc: '4-Pillar Direction Instrument' },
  { n: '14', path: '/you', label: 'You', desc: 'Your Blank Scratchpad' },
  { n: '15', path: '/thank-you', label: 'Thank You', desc: 'Archival Gratitude Letter' },
  { n: '16', path: '/partners', label: 'Partners', desc: 'Official Ecosystem Partners' },
  { n: '17', path: '/brands', label: 'Brands', desc: 'Allied Brands & Wings' },
  { n: '18', path: '/contact', label: 'Dial Us', desc: 'Meeting with Master of Gray' },
  { n: '19', path: '/notepad', label: 'Take Notes', desc: 'Offline Local Scratchpad' },
  { n: '20', path: '/docs', label: 'Docs', desc: 'Documentation Library' },
]

export const arenas = [
  {
    n: '01',
    key: 'schools',
    title: 'Schools',
    line: 'Before the myth hardens.',
    body: 'Early-stage direction, soul-searching, public speaking and the dismantling of herd-mentality career myths, delivered before university applications decide a student’s story for them.',
    points: ['Career-myth teardowns', 'First public-speaking rooms', 'Parent-and-student clarity sessions', 'Direction before admission season'],
  },
  {
    n: '02',
    key: 'colleges',
    title: 'Colleges & Universities',
    line: 'Linkage, not lectures.',
    body: 'Practical industry linkage, portfolio execution and peer-led cohorts across campuses · FUUAST, IBA, Iqra University, SMIU, NED and Hamdard.',
    points: ['Portfolio sprints', 'Peer-led cohort circles', 'LinkedIn & CV rewrite desks', 'Industry linkage rooms'],
  },
  {
    n: '03',
    key: 'online',
    title: 'Online Spaces',
    line: 'Nationwide, after hours.',
    body: 'Digital cohorts, LinkedIn and personal-brand architecture, remote creator communities and asynchronous learning sprints, built for learners who cannot reach a Karachi room.',
    points: ['Live online teardowns', 'Personal brand architecture', 'Asynchronous sprints', 'Creator community rooms'],
  },
  {
    n: '04',
    key: 'projects',
    title: 'Ongoing Projects',
    line: 'Execute beside a mentor.',
    body: 'Live hackshops, startup builds, volunteer leadership, event operations and real-world prototypes where learners execute alongside mentors instead of watching them.',
    points: ['Live hackshops', 'Startup build weeks', 'Volunteer leadership roles', 'Real prototypes, real deadlines'],
  },
]

export const officialPartners = [
  { n: '01', name: 'Mama’s Nuggets', role: 'Food Partner', body: 'Fuelling unscripted cohort dialogues and live community rooms.' },
  { n: '02', name: 'Pixelbee Creatives', role: 'Digital Partner', body: 'Digital campaign amplification and creative production support.' },
  { n: '03', name: 'Emplowise', role: 'Outreach Partner', body: 'Connecting career-ready learners with real hiring pipelines.' },
  { n: '04', name: 'Rise Harbour Trading', role: 'Branding Partner', body: 'Strategic brand backing and commercial ecosystem alignment.' },
  { n: '05', name: 'ALFAAZ Commons', role: 'Community Bartership & Literary Partner', body: 'Mutual literary, dialogue and community space exchange.' },
  { n: '06', name: 'Future Path Organization', role: 'Policy & Terms Cross-Check', body: 'Governance, terms and youth standards reviewed via Ahmed Ali.' },
  { n: '07', name: 'OptiSphere Network', role: 'Entrepreneurship & Training Partner', body: 'Founder education, training rooms and enterprise access.' },
  { n: '08', name: 'UniPadel', role: 'Campus & Sports Community Partner', body: 'Campus reach, active community distribution and youth engagement.' },
]

export const alliedBrands = [
  { n: '01', name: 'Naqsh Objects', role: 'Media & Activation Partner', body: 'Creative direction, visual artifacts and production via @naqshobjects.', lead: 'Syed Kawish' },
  { n: '02', name: 'The Creative Nexus (TCN)', role: 'Community & Sub-Wing Ecosystem', body: 'Community operations, programme management and SEO support.', lead: 'Amna Siddiqui · Tooba Sheikh' },
  { n: '03', name: 'Advegen', role: 'Strategic Positioning & Brand Copywriting', body: 'Research-led brand architecture and the 30-day stage-gate method.', lead: 'Muhammad Ali · Syed Kawish' },
  { n: '04', name: 'AI Baithak & TechBaithak', role: 'AI Engineering & Freelancing Community', body: 'Agentic AI literacy, builder workshops and freelancer mobilisation.', lead: 'Abdullah' },
  { n: '05', name: 'AWS Cloud Club / AWS SBG Karachi', role: 'Cloud & Developer Talent Funnel', body: 'Cloud community leadership and a direct pipeline of student builders.', lead: 'AWSCD Karachi' },
]

export const projects = [
  {
    n: '01',
    title: 'TEDx Lyari',
    year: '2025 to 2026',
    tag: 'STAGE / SPONSORSHIP',
    body: 'Corporate and partnership sponsorship outreach, stage alignment and grassroots Karachi narrative curation.',
    tint: 'oxblood' as const,
    image: asset('/plates/handshake-01.jpg'),
  },
  {
    n: '02',
    title: 'AWSCD Karachi & AWS SBG',
    year: '2025 to 2026',
    tag: 'COMMUNITY / CLOUD',
    body: 'Cloud community leadership and talent funneling, builder storytelling reaching 500+ practitioners and student builders.',
    tint: 'abyss' as const,
    image: asset('/plates/frames-wall.jpg'),
  },
  {
    n: '03',
    title: 'Nexora Esports Championship',
    year: '2025 to 2026',
    tag: 'EVENT / OPERATIONS',
    body: 'Eight live LAN tournament venues and 30+ volunteers led on-ground, with broadcast framing and multi-venue identity.',
    tint: 'aubergine' as const,
    image: asset('/plates/handshake-02.jpg'),
  },
  {
    n: '04',
    title: 'GITECH Pakistan 2026',
    year: '2026',
    tag: 'DELEGATION / B2B',
    body: 'B2B AI, Tech and Cyber Expo delegation and visibility, practical execution, agentic workflows and career ownership on a national floor.',
    tint: 'abyss' as const,
    image: asset('/plates/gitech-badge.jpg'),
  },
  {
    n: '05',
    title: 'IBA CEDIR Chai Connections',
    year: '2026',
    tag: 'ROOM / FOUNDERS',
    body: 'Founder, alumni and startup networking at Aman Tower, IBA City Campus, informal conversation outperforming rigid panels.',
    tint: 'oxblood' as const,
    image: asset('/plates/notes-01.jpg'),
  },
  {
    n: '06',
    title: 'Freelancers Baithak 2.0',
    year: '2026',
    tag: 'KEYNOTE / ECOSYSTEM',
    body: 'Fasset × TechBaithak on-stage speaking and freelancer ecosystem mobilisation, challenging passive career advice with grounded self-direction.',
    tint: 'aubergine' as const,
    image: asset('/plates/notes-02.jpg'),
  },
  {
    n: '07',
    title: 'CEGA × Alibaba Cloud Sprint',
    year: '2026',
    tag: 'HACKSHOP / PROTOTYPE',
    body: 'Rapid prototyping and brand inspiration workshops at NED University, vibe-coded, hand-coded and everything in between, shipped in one sitting.',
    tint: 'abyss' as const,
    image: asset('/plates/mockup-polo.jpg'),
  },
]

export const metrics = [
  { n: '08', sup: '+', label: 'Verified partners', body: 'Onboarded before public launch, with zero starting capital.' },
  { n: '70', sup: '%+', label: 'Incentive alignment', body: 'Core team and mentor incentives aligned before rollout.' },
  { n: '06', sup: '', label: 'Campuses linked', body: 'FUUAST, IBA, Iqra University, SMIU, NED and Hamdard.' },
  { n: '04', sup: '', label: 'Arenas live', body: 'Schools, colleges, online spaces and ongoing projects.' },
]

export const venues = [
  { n: '01', title: 'Public Libraries', body: 'Quiet focus, deep reading, rough notes and 1-to-1 self-pillar diagnostics.', status: 'APPROVED' },
  { n: '02', title: 'Open Parks', body: 'Unscripted open-air peer circles, Ikigai reflections and candid chai dialogues.', status: 'APPROVED' },
  { n: '03', title: 'Live Online Rooms', body: 'Agentic AI hackshops, live LinkedIn teardowns and nationwide cohort sprints.', status: 'APPROVED' },
  { n: '04', title: 'Malls, Incubators, Lecture Halls', body: 'Passive hangouts, hollow incubation theatre and rigid lecture halls.', status: 'REFUSED' },
]

export const modules = [
  { code: 'MOD-01', title: 'Leadership, Ownership & Volunteerism', lead: 'Usama Akhtar', format: 'Interactive group room', output: 'Personal ownership charter' },
  { code: 'MOD-02', title: '1-to-1 Self-Pillar Consultancy', lead: 'Dheeraj Maheshwari', format: 'Individual diagnostic', output: 'Foundation audit worksheet' },
  { code: 'MOD-03', title: 'Ikigai & Soul-Searching', lead: 'Sushil Kumar Chellani', format: 'Facilitated reflection circle', output: 'Ikigai synthesis map' },
  { code: 'MOD-04', title: 'Profile, CV & LinkedIn Desk', lead: 'Abdul Hadi Lakhpatwala', format: 'Direct editorial teardown', output: 'Rewritten profile & proof CV' },
  { code: 'MOD-05', title: 'Agentic AI & Basic Library', lead: 'Abdullah (AI Baithak)', format: 'Live hands-on hackshop', output: 'Working personal workflow' },
  { code: 'MOD-06', title: 'Brand Positioning & Narrative', lead: 'Muhammad Ali & Hamza (ZL)', format: 'Live positioning sprint', output: 'One-page positioning brief' },
]

/* ---------------- roadmap engine ---------------- */

export const roadmapArenas = [
  { key: 'school', title: 'School Student', desc: 'Pre-university. Direction, speaking, myth-breaking.', venue: 'A school library or a quiet park bench after class' },
  { key: 'college', title: 'College / University', desc: 'Campus years. Portfolio, linkage, peer cohorts.', venue: 'Your campus library, a public park circle or a live online room' },
  { key: 'online', title: 'Online Community / Creator', desc: 'Remote across Pakistan. Brand architecture, digital cohorts.', venue: 'A live online room, one screen, one hour, one artifact' },
  { key: 'project', title: 'Ongoing Project Builder', desc: 'Already building. Execution, proof, leverage.', venue: 'Your project room, a library table or a park sprint' },
]

export const unlearnMyths = [
  { key: 'permission', text: 'Waiting for permission', note: 'Nobody is coming to tap you on the shoulder.' },
  { key: 'certificates', text: 'Collecting certificates without shipping', note: 'Proof of work outranks proof of attendance.' },
  { key: 'advice', text: 'Seeking generic advice instead of direction', note: 'Advice fills a page. Direction changes a week.' },
  { key: 'titles', text: 'Chasing titles before ownership', note: 'Own a room before you name a role.' },
  { key: 'platform', text: 'Building a platform before a practice', note: 'Substance first. Signal follows.' },
]

export const skills = [
  { key: 'writing', label: 'Writing' },
  { key: 'design', label: 'Design' },
  { key: 'code', label: 'Coding / AI' },
  { key: 'speaking', label: 'Public Speaking' },
  { key: 'operations', label: 'Operations' },
]

export const calibration = [
  {
    q: 'A room goes quiet and an idea needs to be defended. What do you reach for first?',
    a: { label: 'A clear structure and a sharpened sentence.', trait: 'gray' },
    b: { label: 'The energy to say it out loud and move the room.', trait: 'yang' },
  },
  {
    q: 'You have one free month and no audience. Where does it go?',
    a: { label: 'Deep craft, build something worth showing.', trait: 'yin' },
    b: { label: 'Many conversations, find the people who need it.', trait: 'yang' },
  },
  {
    q: 'A plan breaks on day nine. Your instinct?',
    a: { label: 'Diagnose, re-sequence, protect the standard.', trait: 'gray' },
    b: { label: 'Ship the smallest version tonight and learn live.', trait: 'yang' },
  },
  {
    q: 'What does your work most need before it scales?',
    a: { label: 'A visual language and a reason to be remembered.', trait: 'yin' },
    b: { label: 'A delivery rhythm that survives a bad week.', trait: 'gray' },
  },
]

export const polarityProfiles = {
  yin: {
    title: 'YIN · CRAFT & DEPTH',
    short: 'You lead with form, patience and structural precision.',
    body: 'Your advantage is depth: you can make a thing worth looking at and worth trusting. Your risk is invisibility, the work exists but the room never hears about it. Your roadmap prioritises shipping publicly before the craft feels finished.',
    masters: ['uzair-ahmad'],
    plan: {
      d30: ['Publish one proof-of-work artifact on a public URL.', 'Rewrite your profile around craft, not credentials.', 'Book a 1-to-1 self-pillar diagnostic.'],
      d60: ['Run a 3-artifact portfolio sprint inside a library.', 'Present your work to five strangers and record the questions.', 'Join one live DISCREET online teardown.'],
      d90: ['Deliver a small workshop teaching your craft to peers.', 'Publish the case study behind the artifact.', 'Apply the design system to one real client or project.'],
    },
  },
  yang: {
    title: 'YANG · MOMENTUM & OUTREACH',
    short: 'You lead with energy, initiation and the will to move first.',
    body: 'Your advantage is motion: you start things, meet people and create heat. Your risk is dispersion, five open fronts and no finished evidence. Your roadmap prioritises one shipped artifact and one measurable commitment.',
    masters: ['sushil-kumar-chellani', 'adiyan'],
    plan: {
      d30: ['Choose one project and close every other front for 30 days.', 'Write a one-page positioning brief for yourself.', 'Attend one physical room and speak once.'],
      d60: ['Ship the smallest usable version of the project.', 'Run three structured conversations with people who need it.', 'Document the build in public, weekly.'],
      d90: ['Present the result on a stage or in a live room.', 'Convert one conversation into a collaboration.', 'Set a 90-day cadence you can defend.'],
    },
  },
  gray: {
    title: 'GRAY · STRATEGY & SYNTHESIS',
    short: 'You lead with judgement, balance and the long view.',
    body: 'Your advantage is synthesis: you see the whole board and the trap in the obvious move. Your risk is over-analysis, the perfect plan that never meets a room. Your roadmap prioritises irreversible action and public evidence.',
    masters: ['abdul-hadi'],
    plan: {
      d30: ['Write the one decision you have been avoiding, and date it.', 'Map your ecosystem: three rooms, three people, three asks.', 'Publish a short strategic note on your actual thesis.'],
      d60: ['Run a 30-day stage-gate on one idea with a named owner: you.', 'Build and ship a proof artifact, imperfect and public.', 'Secure one external review of the plan.'],
      d90: ['Deliver a workshop or teardown from your strategy work.', 'Rewrite your profile around decisions, not descriptions.', 'Commit to one 12-month project and defend the cadence.'],
    },
  },
}

export const contactEmail = 'growth.discreet@gmail.com'
export const attribution = 'Designed by Afshan Sohrab · Logo by Afshan Sohrab & Noorie'
export const legalDocs = [
  { label: 'Privacy Policy', href: 'https://github.com/Diocese-trees/discreet/blob/main/docs/PRIVACY_POLICY.md', status: 'DORMANT' },
  { label: 'Terms & Conditions', href: 'https://github.com/Diocese-trees/discreet/blob/main/docs/TERMS_AND_CONDITIONS.md', status: 'DORMANT' },
  { label: 'Governance', href: 'https://github.com/Diocese-trees/discreet/blob/main/docs/GOVERNANCE.md', status: 'DORMANT' },
]
/* Connect channels. Only live, verified links render to avoid dead buttons. */
export const socials: { key: 'instagram' | 'linkedin' | 'youtube' | 'github' | 'email'; label: string; href: string }[] = [
  { key: 'github', label: 'GitHub', href: 'https://github.com/Diocese-trees/discreet' },
  { key: 'email', label: 'Email', href: `mailto:${contactEmail}` },
]
