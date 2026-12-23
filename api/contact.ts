import { Resend } from 'resend'
import { z } from 'zod'

const intakeSubmissionSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  arena: z.enum(['school', 'college', 'online', 'project']).optional(),
  message: z.string().min(10).max(2000),
})

type Req = { method?: string; body?: unknown }
type Res = { status: (code: number) => { json: (body: unknown) => void } }

const RECIPIENT = process.env.CONTACT_EMAIL || 'growth.discreet@gmail.com'
const SENDER = process.env.RESEND_FROM || 'D I S C R E E T <onboarding@resend.dev>'

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const parsed = intakeSubmissionSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid input', issues: parsed.error.issues })
  }
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return res.status(200).json({
      ok: true,
      sent: false,
      note: 'Validated cleanly. Add RESEND_API_KEY in Vercel Environment Variables to send emails to ' + RECIPIENT,
    })
  }
  try {
    const resend = new Resend(apiKey)
    const { data, error } = await resend.emails.send({
      from: SENDER,
      to: RECIPIENT,
      replyTo: parsed.data.email,
      subject: `D I S C R E E T Intake: ${parsed.data.name}`,
      text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nArena: ${parsed.data.arena ?? 'unspecified'}\n\n${parsed.data.message}`,
    })
    if (error) {
      return res.status(502).json({ ok: false, sent: false, error: error.message })
    }
    return res.status(200).json({ ok: true, sent: true, id: data?.id ?? null })
  } catch (err) {
    return res.status(500).json({ ok: false, sent: false, error: err instanceof Error ? err.message : 'Email send failed' })
  }
}
