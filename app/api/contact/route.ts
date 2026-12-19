import { NextResponse } from 'next/server'

interface ContactPayload {
  name?: string
  email?: string
  message?: string
}

export async function POST(request: Request) {
  let body: ContactPayload
  try {
    body = (await request.json()) as ContactPayload
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 })
  }

  const name = (body.name ?? '').trim() || 'Portfolio Visitor'
  const email = (body.email ?? '').trim()
  const message = (body.message ?? '').trim()

  if (!email || !email.includes('@')) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  }
  if (!message) {
    return NextResponse.json({ error: 'Please enter a message before sending.' }, { status: 400 })
  }

  const resendKey = process.env.RESEND_API_KEY
  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
        to: ['0243roshan@gmail.com'],
        reply_to: email,
        subject: `Portfolio Inquiry from ${name}`,
        text: `From: ${name} (${email})\n\n${message}`,
      }),
    })

    if (!res.ok) {
      const detail = await res.text().catch(() => 'Resend error')
      return NextResponse.json({ error: 'Failed to send email.', detail }, { status: 502 })
    }

    return NextResponse.json({ ok: true, provider: 'resend' })
  }

  const formspreeUrl = process.env.FORMSPREE_ENDPOINT
  if (formspreeUrl) {
    const res = await fetch(formspreeUrl, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, message }),
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to forward message to Formspree.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true, provider: 'formspree' })
  }

  // Fallback when no mail provider env var is configured yet
  console.info('[contact-api] Received inquiry:', { name, email, messageLength: message.length })
  return NextResponse.json({ ok: true, provider: 'logged' })
}
