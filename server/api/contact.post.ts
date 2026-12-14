import { z } from 'zod'
import { profile } from '~/data/portfolio'
import type { ContactResult } from '~/types/portfolio'

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  message: z.string().trim().min(10).max(2000)
})

// Validates and returns a mail draft. To send server-side, call a mail provider here.
export default defineEventHandler(async (event): Promise<ContactResult> => {
  const r = schema.safeParse(await readBody(event))
  if (!r.success) {
    setResponseStatus(event, 422)
    return { ok: false, errors: r.error.issues.map(i => `${i.path.join('.')}: ${i.message}`) }
  }
  const { name, email, message } = r.data
  const q = (v: string) => encodeURIComponent(v)
  return { ok: true, mailto: `mailto:${profile.email}?subject=${q(`Message from ${name}`)}&body=${q(`${message}\n\n${name} <${email}>`)}` }
})
