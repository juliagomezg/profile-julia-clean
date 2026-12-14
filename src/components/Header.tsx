'use client'

import { useState } from 'react'
import { navLinks } from '@/content/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <nav className="sticky top-0 z-20 border-b border-line bg-[rgba(244,244,247,.86)] backdrop-blur-[12px]">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-6 py-3">
        <a href="#top" onClick={close} className="flex items-center gap-2.5 text-[15px] font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-[7px] bg-ink font-display text-[11px] font-black text-white">
            JG
          </span>
          <span>Julia Gómez</span>
        </a>
        <div className="flex flex-wrap items-center gap-x-[22px] gap-y-2 text-sm text-[#4A4B5C]">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hidden transition-colors hover:text-blue md:inline">
              {l.label}
            </a>
          ))}
          <a href="#contacto" onClick={close} className="rounded-[9px] bg-ink px-4 py-[9px] text-[13px] font-semibold text-white">
            Contacto
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="grid h-[38px] w-[38px] place-items-center rounded-[9px] border border-line bg-white text-ink md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" />
              ) : (
                <path d="M2.5 5h13M2.5 9h13M2.5 13h13" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="menu-movil" className="border-t border-line md:hidden">
          <ul className="mx-auto flex max-w-page flex-col px-6 py-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={close}
                  className="block py-3 text-[15px] font-medium text-ink transition-colors hover:text-blue"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
