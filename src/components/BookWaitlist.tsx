'use client'

import { useState, type FormEvent } from 'react'

type Status = 'idle' | 'loading' | 'error' | 'failed' | 'ok'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function BookWaitlist() {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'loading') return
    const value = email.trim()
    if (!EMAIL_RE.test(value)) {
      setStatus('error')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: value, website }),
      })
      if (!res.ok) throw new Error()
      setStatus('ok')
      setEmail('')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'ok') {
    return (
      <p role="status" className="text-center text-[14.5px] text-accent">
        Listo. Te aviso en cuanto salga el libro.
      </p>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="flex w-full max-w-[420px] flex-col gap-4">
      {/* Honeypot para bots, invisible para personas */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />
      <div className="flex flex-wrap items-end gap-4">
        <input
          type="email"
          placeholder="tu@email.com"
          aria-label="Correo electrónico"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status !== 'loading') setStatus('idle')
          }}
          className={`min-w-0 flex-[1_1_220px] border-0 border-b bg-transparent py-3 text-[15px] text-ink outline-none transition-colors focus:border-accent ${
            status === 'error' ? 'border-[#f0a0a0]' : 'border-line2'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-outline flex flex-none items-center gap-2.5 bg-transparent px-6 py-[13px] text-sm font-medium disabled:opacity-60"
        >
          {status === 'loading' ? 'Guardando…' : 'Avísame cuando salga'} <span>→</span>
        </button>
      </div>
      <div className="min-h-[20px] text-center text-[12.5px]">
        {status === 'error' && (
          <span role="alert" className="text-[#f0a0a0]">
            Revisa tu correo, parece incompleto.
          </span>
        )}
        {status === 'failed' && (
          <span role="alert" className="text-[#f0a0a0]">
            No se pudo guardar. Intenta de nuevo en un momento.
          </span>
        )}
        {(status === 'idle' || status === 'loading') && <span className="text-faint">Solo un correo, cuando salga.</span>}
      </div>
    </form>
  )
}
