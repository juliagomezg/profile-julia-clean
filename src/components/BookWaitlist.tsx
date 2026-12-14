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
      <p role="status" className="rounded-[11px] bg-white/10 px-5 py-4 text-[15px] font-medium text-white">
        Listo. Te aviso en cuanto salga el libro.
      </p>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="flex w-full max-w-[460px] flex-col gap-3">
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
      <div className="flex flex-wrap gap-2.5">
        <input
          type="email"
          placeholder="tu@email.com"
          aria-label="Correo electrónico"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status !== 'loading') setStatus('idle')
          }}
          className={`min-w-0 flex-[1_1_220px] rounded-[11px] border bg-white/[.06] px-4 py-3.5 text-[15px] text-white outline-none transition-colors placeholder:text-[#8F90A3] focus:border-[#5B8DEF] ${
            status === 'error' ? 'border-[#f0a0a0]' : 'border-white/20'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex flex-none items-center gap-2 rounded-[11px] bg-white px-[22px] py-3.5 text-[15px] font-semibold text-ink disabled:opacity-60"
        >
          {status === 'loading' ? 'Guardando…' : 'Avísame cuando salga'} <span>→</span>
        </button>
      </div>
      <div className="min-h-[20px] font-mono text-xs">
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
        {(status === 'idle' || status === 'loading') && <span className="text-[#8F90A3]">Solo un correo, cuando salga.</span>}
      </div>
    </form>
  )
}
