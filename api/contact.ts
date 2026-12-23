import { intakeSubmissionSchema } from '../lib/schema'

type Req = { method?: string; body?: unknown }
type Res = { status: (code: number) => { json: (body: unknown) => void } }

export default function handler(req: Req, res: Res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const parsed = intakeSubmissionSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid input', issues: parsed.error.issues })
  }
  // Ready to persist to Postgres (Supabase/Neon) and email via Resend once env vars are set.
  return res.status(200).json({
    ok: true,
    stored: false,
    note: 'Validated cleanly. Attach DATABASE_URL and RESEND_API_KEY in Vercel env vars to persist.',
    data: { name: parsed.data.name, arena: parsed.data.arena ?? null },
  })
}
