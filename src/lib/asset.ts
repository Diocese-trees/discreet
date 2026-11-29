/**
 * Resolve a public-folder asset so one build works from a web server root,
 * from a GitHub Pages sub-path, and from `file://`.
 * Resolves against the document base URI, which the build sets per target.
 */
export function asset(path: string) {
  const clean = path.startsWith('/') ? path.slice(1) : path
  const base = document.baseURI.endsWith('/') ? document.baseURI : `${document.baseURI}/`
  return `${base}${clean}`
}