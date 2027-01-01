import { useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from './UI'

/**
 * React Bits SplitText (TS-TW, framer-motion, reduced-motion safe)
 * Ref: https://reactbits.dev/text-animations/split-text
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.045,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
}) {
  const reduced = useReducedMotion()
  const chars = Array.from(text)

  if (reduced) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={className} aria-label={text} style={{ display: 'inline-block' }}>
      {chars.map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 26, rotateX: 28 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.65, delay: delay + i * stagger, ease: EASE }}
          style={{ display: 'inline-block', transformOrigin: 'bottom center' }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  )
}

/**
 * React Bits Magnet (TS-TW, reduced-motion safe)
 * Ref: https://reactbits.dev/animations/magnet
 */
export function Magnet({
  children,
  strength = 0.22,
  maxOffset = 8,
  className,
}: {
  children: ReactNode
  strength?: number
  maxOffset?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const rawX = (e.clientX - (rect.left + rect.width / 2)) * strength
    const rawY = (e.clientY - (rect.top + rect.height / 2)) * strength
    const clamp = (v: number) => Math.max(-maxOffset, Math.min(maxOffset, v))
    setPos({ x: clamp(rawX), y: clamp(rawY) })
  }

  function handleLeave() {
    setPos({ x: 0, y: 0 })
  }

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        display: 'inline-block',
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: pos.x === 0 && pos.y === 0
          ? 'transform 0.35s cubic-bezier(.22,1,.36,1)'
          : 'transform 0.08s ease-out',
      }}
    >
      {children}
    </div>
  )
}
