import { z } from 'zod'

/* Theme-agnostic content schema shared between frontend and future Vercel API routes. */
export const contentItemSchema = z.object({
  title: z.string().min(2).max(160),
  slug: z.string().min(2).max(120).regex(/^[a-z0-9-]+$/),
  type: z.enum(['blog', 'resource', 'video', 'dossier']),
  body: z.string().default(''),
  media_url: z.string().url().optional(),
  tags: z.array(z.string()).default([]),
})

export const intakeSubmissionSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  arena: z.enum(['school', 'college', 'online', 'project']).optional(),
  message: z.string().min(10).max(2000),
})

export type ContentItem = z.infer<typeof contentItemSchema>
export type IntakeSubmission = z.infer<typeof intakeSubmissionSchema>
