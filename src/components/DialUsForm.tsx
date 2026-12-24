import { useState, type FormEvent } from 'react'

function cleanText(raw: string): string {
  return raw.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
}

export default function DialUsForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('Mentorship')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (website) return // silent drop for bots
    setStatus('sending')
    setFeedback('')

    const payload = {
      name: cleanText(name),
      email: cleanText(email),
      topic: cleanText(topic),
      message: cleanText(message).slice(0, 1000),
    }

    if (!payload.name || !payload.email || !payload.message) {
      setStatus('error')
      setFeedback('Please enter valid plain text in name, email, and message.')
      return
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        setStatus('error')
        setFeedback('Please check your name, email, and message (no attachments).')
        return
      }
      setStatus('sent')
      setFeedback('Message cleaned and received. Expect a direct reply.')
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus('error')
      setFeedback('Could not send right now. Email growth.discreet@gmail.com directly.')
    }
  }

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16 items-start">
          <div>
            <h2
              className="display"
              style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.8rem)', lineHeight: 0.96, marginBottom: 12 }}
            >
              MEETING WITH<br />MASTER OF GRAY?
            </h2>
            <p className="lede" style={{ maxWidth: 460, marginBottom: 24 }}>
              Short, direct, no pitch decks, no file attachments. Every message is cleaned before it reaches the inbox.
            </p>
            {/* Reserved image slots for approved photos */}
            <div className="grid grid-cols-3 gap-3">
              {['Abdul Hadi (Phone)', 'Core Team', 'Room Strip'].map((label) => (
                <div
                  key={label}
                  className="flex aspect-[4/5] items-center justify-center border p-2 text-center"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <span className="mono-label faint" style={{ fontSize: '0.6rem' }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-4 border p-6"
            style={{ borderColor: 'var(--line)' }}
          >
            {/* Honeypot */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <label className="grid gap-1.5">
              <span className="mono-label faint">NAME</span>
              <input
                type="text"
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border bg-transparent px-3 py-2.5 text-sm outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--fg)' }}
              />
            </label>
            <label className="grid gap-1.5">
              <span className="mono-label faint">EMAIL</span>
              <input
                type="email"
                required
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border bg-transparent px-3 py-2.5 text-sm outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--fg)' }}
              />
            </label>
            <label className="grid gap-1.5">
              <span className="mono-label faint">TOPIC</span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="border bg-transparent px-3 py-2.5 text-sm outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--fg)' }}
              >
                {['Mentorship', 'Partnership', 'Speaking', 'General'].map((t) => (
                  <option key={t} value={t} style={{ color: '#111' }}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5">
              <span className="mono-label faint">MESSAGE (MAX 1,000 CHARS · NO ATTACHMENTS)</span>
              <textarea
                required
                rows={4}
                maxLength={1000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="border bg-transparent px-3 py-2.5 text-sm outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--fg)' }}
              />
            </label>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn cursor-pointer justify-center"
            >
              {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
            </button>
            {feedback && (
              <p className="mono-label" style={{ opacity: 0.85 }}>
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
