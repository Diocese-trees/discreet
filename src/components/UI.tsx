import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Copy, Check } from 'lucide-react'
import { webpSrcSet } from '../lib/img'

export const EASE = [0.22, 1, 0.36, 1] as const

export function Reveal({ children, className = '', delay = 0, y = 26 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export function MaskLine({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%' }}
        whileInView={{ y: '0%' }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function PageHead({
  n,
  title,
  kicker,
  lede,
  children,
  ghost,
  printHidden = false,
}: {
  n: string
  title: ReactNode
  kicker: string
  lede?: ReactNode
  children?: ReactNode
  ghost?: string
  printHidden?: boolean
}) {
  return (
    <section className={`section${printHidden ? ' print-hide' : ''}`} style={{ paddingTop: 'clamp(44px, 6vw, 84px)' }}>
      <div className="wrap">
        <div className="flex items-center justify-between gap-6" style={{ borderBottom: '1px solid var(--line)', paddingBottom: 14 }}>
          <span className="mono-label">FILE {n} <span className="faint">/ 12</span></span>
          <span className="mono-label faint">D I S C R E E T · 2026</span>
        </div>

        <div className="grid gap-8 lg:gap-16" style={{ gridTemplateColumns: 'minmax(0,1fr)', marginTop: 'clamp(30px, 5vw, 56px)' }}>
          <div className="flex items-start justify-between gap-8">
            <div style={{ maxWidth: 980 }}>
              <span className="kicker-row">{kicker}</span>
              <h1 className="display h1" style={{ marginTop: 18 }}>
                {title}
              </h1>
            </div>
            <span className="display outline-text hidden lg:block" style={{ fontSize: 'clamp(6rem, 12vw, 13rem)', lineHeight: 0.75 }}>
              {n}
            </span>
          </div>
          {lede ? (
            <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] items-end">
              <div className="lede" style={{ maxWidth: 760 }}>{lede}</div>
            </div>
          ) : null}
          {children}
        </div>
        <div style={{ marginTop: 34 }} className="rule" />
        {ghost ? <span className="faint mono-label" style={{ display: 'block', marginTop: 12 }}>{ghost}</span> : null}
      </div>
    </section>
  )
}

export function SectionHead({ index, label, title, aside }: { index: string; label: string; title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end" style={{ marginBottom: 'clamp(28px, 4vw, 52px)' }}>
      <div>
        <span className="kicker-row">{index} / {label}</span>
        <h2 className="display h2" style={{ marginTop: 16 }}>{title}</h2>
      </div>
      {aside ? <div className="lede" style={{ maxWidth: 520, justifySelf: 'end' }}>{aside}</div> : null}
    </div>
  )
}

export function Marquee({ items, dark = false }: { items: ReactNode[]; dark?: boolean }) {
  const row = (
    <>
      {items.map((t, i) => (
        <span key={i}>
          {t}
          <span className="sep"> &nbsp;·&nbsp; </span>
        </span>
      ))}
    </>
  )
  return (
    <div className="marquee" style={dark ? { background: '#000', color: '#fff', '--bg': '#000', '--fg': '#fff', '--dim': '#8a8a8a', '--line': 'rgba(255,255,255,.18)' } as CSSProperties : undefined}>
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  )
}

export function CopyEmail({ email, className = '' }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = email
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button type="button" className={`copy-email ${className}`} onClick={copy} aria-label={`Copy email address ${email}`}>
      {copied ? <Check size={12} strokeWidth={1.8} aria-hidden /> : <Copy size={12} strokeWidth={1.8} aria-hidden />}
      <span role="status" aria-live="polite">{copied ? 'COPIED' : 'COPY'}</span>
    </button>
  )
}

export function SmartImg({
  src,
  alt,
  sizes = '100vw',
  eager = false,
  className = '',
  width,
  height,
}: {
  src: string
  alt: string
  sizes?: string
  eager?: boolean
  className?: string
  width?: number
  height?: number
}) {
  const srcSet = webpSrcSet(src)
  return (
    <picture className="smart-img">
      {srcSet ? <source type="image/webp" srcSet={srcSet} sizes={sizes} /> : null}
      <img
        src={src}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  )
}

export function Plate({
  src,
  alt,
  tint = 'ink',
  caption,
  meta,
  className = '',
  ratio = '4 / 3',
  sizes = '(min-width: 1024px) 44vw, 92vw',
  children,
}: {
  src?: string
  alt?: string
  tint?: 'oxblood' | 'abyss' | 'aubergine' | 'ink'
  caption?: string
  meta?: string
  className?: string
  ratio?: string
  sizes?: string
  children?: ReactNode
}) {
  return (
    <div className={`plate plate--${tint} ${className}`} style={{ aspectRatio: ratio }}>
      {src ? <SmartImg src={src} alt={alt ?? caption ?? 'D I S C R E E T field plate'} sizes={sizes} /> : (
        <div className="absolute inset-0 grid place-items-center">
          <div className="dotfield absolute inset-0" style={{ color: '#fff' }} />
          {children}
        </div>
      )}
      {children && src ? <div className="absolute inset-0 grid place-items-center">{children}</div> : null}
      {caption ? (
        <div className="plate-cap">
          <span>{caption}</span>
          <span>{meta}</span>
        </div>
      ) : null}
    </div>
  )
}

export function ArrowLink({ to, children, className = '', solid = false }: { to: string; children: ReactNode; className?: string; solid?: boolean }) {
  return (
    <Link to={to} className={`btn ${solid ? 'btn--solid' : ''} ${className}`}>
      <span>{children}</span>
      <ArrowRight size={16} strokeWidth={1.5} className="arrow-ne" />
    </Link>
  )
}

export function NumStrip({ items }: { items: { n: string; label: string; body: string }[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4" style={{ borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
      {items.map((it) => (
        <div key={it.n} style={{ borderRight: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: 'clamp(18px,2.4vw,30px)' }}>
          <div className="mono-label faint">{it.n}</div>
          <div className="display" style={{ fontSize: 'clamp(1.8rem,2.6vw,2.4rem)', marginTop: 10 }}>{it.label}</div>
          <p className="dim" style={{ fontSize: '.85rem', lineHeight: 1.55, marginTop: 6 }}>{it.body}</p>
        </div>
      ))}
    </div>
  )
}