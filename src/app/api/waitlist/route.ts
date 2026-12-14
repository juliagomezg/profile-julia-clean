import { NextRequest, NextResponse } from 'next/server'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Guarda el correo en la hoja de Google vía el Apps Script publicado como web app
export async function POST(request: NextRequest) {
  const scriptUrl = process.env.WAITLIST_SCRIPT_URL
  const secret = process.env.WAITLIST_SECRET
  if (!scriptUrl || !secret) {
    return NextResponse.json({ error: 'Lista no configurada' }, { status: 503 })
  }

  let body: { email?: unknown; website?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida' }, { status: 400 })
  }

  // Campo oculto: si viene lleno es un bot; respondemos ok sin guardar
  if (body.website) return NextResponse.json({ ok: true })

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Correo inválido' }, { status: 400 })
  }

  try {
    const res = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, email, source: 'libro' }),
      cache: 'no-store',
    })
    const data = await res.json().catch(() => null)
    if (data?.error === 'rate_limited') {
      return NextResponse.json({ error: 'Demasiados registros, intenta más tarde' }, { status: 429 })
    }
    if (!res.ok || !data?.ok) throw new Error(data?.error || `HTTP ${res.status}`)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('waitlist:', error)
    return NextResponse.json({ error: 'No se pudo guardar' }, { status: 502 })
  }
}
