'use server'

export type ContactState =
  | { ok: true; message: string }
  | { ok: false; message: string }

function asString(v: FormDataEntryValue | null) {
  if (typeof v !== 'string') return ''
  return v.trim()
}

export async function submitContact(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = asString(formData.get('name'))
  const email = asString(formData.get('email'))
  const occasion = asString(formData.get('occasion'))
  const message = asString(formData.get('message'))

  if (!name || !email || !message) {
    return { ok: false, message: 'Please fill in name, email, and message.' }
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!emailOk) {
    return { ok: false, message: 'Please enter a valid email address.' }
  }

  // Demo behavior: simulate a real submission (no external service required).
  await new Promise((r) => setTimeout(r, 600))

  const suffix = occasion ? ` about your ${occasion}` : ''
  return {
    ok: true,
    message: `Thanks, ${name}! We’ll reply to ${email}${suffix} shortly.`,
  }
}

