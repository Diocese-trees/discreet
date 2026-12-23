import { asset } from '../lib/asset'

/* Official DISCREET marks (designed by Afshan Sohrab & Noorie):
   Light/Fire surface uses discreet-mark-light.jpg; Dark/Water surface
   uses discreet-mark-dark.jpg. Both are rendered and toggled via polarity CSS. */
export function Logo({
  size = 44,
  tone = 'auto',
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
      <img className="logo-fist logo-fist--color" src={asset('/brand/discreet-mark-light.jpg')} alt="" decoding="async" />
      <img className="logo-fist logo-fist--ink" src={asset('/brand/discreet-mark-dark.jpg')} alt="" decoding="async" />
    </span>
  )
}
