import { asset } from '../lib/asset'

/* The DISCREET mark: clenched fist in a disc, wordmark beneath.
   Color plate on paper, inverted plate on ink. Both files are rendered
   and the active one is chosen in CSS so the mark follows polarity. */
export function Logo({
  size = 44,
  tone = 'auto',
  word = true,
  className = '',
}: {
  size?: number
  tone?: 'auto' | 'paper' | 'ink'
  word?: boolean
  className?: string
}) {
  const toneClass = tone === 'auto' ? '' : `logo--${tone}`
  return (
    <span
      className={`logo ${toneClass} ${className}`}
      style={{ ['--s' as string]: `${size}px` }}
      aria-hidden="true"
    >
      <img className="logo-fist logo-fist--color" src={asset('/brand/grip-color.png')} alt="" decoding="async" />
      <img className="logo-fist logo-fist--ink" src={asset('/brand/grip-mono.png')} alt="" decoding="async" />
      {word && <span className="logo-word">DISCREET</span>}
    </span>
  )
}
