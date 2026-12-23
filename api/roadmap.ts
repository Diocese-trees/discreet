type Req = { method?: string; body?: { arena?: string; polarity?: string; callSign?: string } }
type Res = { status: (code: number) => { json: (body: unknown) => void } }

export default function handler(req: Req, res: Res) {
  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, persistence: 'local-only until DATABASE_URL is attached' })
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const id = Math.random().toString(36).slice(2, 10)
  return res.status(200).json({
    ok: true,
    id,
    sharePath: `/roadmap?id=${id}`,
    stored: false,
    note: 'Attach DATABASE_URL (Supabase/Neon) in Vercel env vars to persist dossiers.',
  })
}
