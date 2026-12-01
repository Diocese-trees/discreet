/* Per-route metadata. One source of truth for titles, descriptions and
   share cards so no page inherits the homepage by accident. */
export type PageMeta = { title: string; description: string; slug: string }

export const SITE_URL = 'https://diocese-trees.github.io/discreet'

/* GitHub Pages and file:// builds run on HashRouter, so their canonical
   URLs must carry the hash or they point at a 404. */
const HASHED = typeof window !== 'undefined' && (window.location.protocol === 'file:' || import.meta.env.VITE_ROUTER === 'hash')

export function routeUrl(pathname: string) {
  if (pathname === '/') return `${SITE_URL}/`
  return HASHED ? `${SITE_URL}/#${pathname}` : `${SITE_URL}${pathname}`
}

export const PAGE_META: Record<string, PageMeta> = {
  '/': {
    slug: 'home',
    title: 'D I S C R E E T · from learner, by learners',
    description: 'A career-building initiative from learner, by learners. Direction, proof of work and a room that expects you to build. Unlearn. Add less. Subtract more.',
  },
  '/why-discreet': {
    slug: 'why',
    title: 'Why D I S C R E E T · the doctrine',
    description: 'The argument behind the initiative: the advice surplus, the unlearn mechanism, the borrowed scripts it refuses, and the standard it holds.',
  },
  '/mission-vision-goal': {
    slug: 'mission',
    title: 'Mission, vision, goal · D I S C R E E T',
    description: 'Two lines each, and one goal: achieve the feats once achieved by heroes. Edhi service, Arfa proof, Salam science, Asma courage.',
  },
  '/who-is-it-for': {
    slug: 'who',
    title: 'Who it is for · D I S C R E E T',
    description: 'Schools, colleges, online spaces and ongoing projects. Four arenas, one standard, and the learner each one is built for.',
  },
  '/heroes': {
    slug: 'heroes',
    title: 'The Hall of Heroes · D I S C R E E T',
    description: 'Twenty seats: fifteen held across code, design, business, music, art, literature and startup. Four open. One reserved for you.',
  },
  '/master-of-gray': {
    slug: 'gray',
    title: 'Master of Gray · D I S C R E E T',
    description: 'Synthesis, balance and law. The seat that holds two truths at once and still makes a decision.',
  },
  '/master-of-yin': {
    slug: 'yin',
    title: 'Master of Yin · D I S C R E E T',
    description: 'Form, silence and identity. Master Innovator Uzair Ahmad on depth, invention and the craft that outlasts noise.',
  },
  '/master-of-yang': {
    slug: 'yang',
    title: 'Master of Yang · D I S C R E E T',
    description: 'Action, ikigai and momentum. The seat for the learner who moves first and needs one shipped artifact.',
  },
  '/mentors': {
    slug: 'mentors',
    title: 'The Mentors Council · D I S C R E E T',
    description: 'Eight practitioners, one direct line each. The council that reviews the work and refuses fluff.',
  },
  '/partners-brands': {
    slug: 'partners',
    title: 'Partners and ecosystem · D I S C R E E T',
    description: 'The campuses, studios and brands that host the rooms, fund the seats and take the work seriously.',
  },
  '/projects-impact': {
    slug: 'projects',
    title: 'Projects and impact · D I S C R E E T',
    description: 'The ledger of artifacts: what learners built, who reviewed it, and what changed because of it.',
  },
  '/roadmap': {
    slug: 'roadmap',
    title: 'Your roadmap engine · D I S C R E E T',
    description: 'Four honest questions, one polarity calibration, a printable 30-60-90 day dossier. Yours to keep, share and defend.',
  },
}

export function applyMeta(pathname: string) {
  const meta = PAGE_META[pathname] ?? {
    slug: 'home',
    title: 'Wrong door · D I S C R E E T',
    description: 'There is no page at this address. The index is the full map.',
  }
  const url = routeUrl(pathname)
  const image = `${SITE_URL}/og/${meta.slug}.png`
  document.title = meta.title
  const set = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector)
    if (el) el.setAttribute(attr, value)
  }
  const ensure = (sel: string, create: () => HTMLElement) => {
    let el = document.querySelector(sel)
    if (!el) { el = create(); document.head.appendChild(el) }
    return el
  }
  const named = (name: string) => ensure(`meta[name="${name}"]`, () => Object.assign(document.createElement('meta'), { name }))
  ;['description'].forEach((n) => named(n).setAttribute('content', meta.description))
  named('twitter:card').setAttribute('content', 'summary_large_image')
  named('twitter:title').setAttribute('content', meta.title)
  named('twitter:description').setAttribute('content', meta.description)
  named('twitter:image').setAttribute('content', image)
  const prop = (p: string) => ensure(`meta[property="${p}"]`, () => Object.assign(document.createElement('meta'), { property: p }))
  prop('og:type').setAttribute('content', 'website')
  prop('og:title').setAttribute('content', meta.title)
  prop('og:description').setAttribute('content', meta.description)
  prop('og:url').setAttribute('content', url)
  prop('og:image').setAttribute('content', image)
  const canonical = ensure('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })) as HTMLLinkElement
  canonical.setAttribute('href', url)
  void set
}
