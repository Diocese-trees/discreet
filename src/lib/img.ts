/**
 * Responsive WebP helpers for the field plates.
 * The build script (scripts/optimize-images.py) emits -480/-960/-1600
 * siblings next to every jpg and records the real widths in
 * plate-widths.json; we advertise only those via <picture> and keep the
 * original jpg as the fallback for browsers without WebP.
 */
import widths from '../data/plate-widths.json'

type WidthMap = Record<string, number[]>

export function webpSrcSet(src: string) {
  if (!/\.(jpe?g|png)$/i.test(src)) return undefined
  const key = Object.keys(widths as WidthMap).find((k) => src.includes(k))
  const available = key ? (widths as WidthMap)[key] : []
  if (!available.length) return undefined
  return available
    .map((w) => `${src.replace(/\.(jpe?g|png)$/i, `-${w}.webp`)} ${w}w`)
    .join(', ')
}
