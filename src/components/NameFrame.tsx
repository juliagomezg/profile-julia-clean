'use client'

import { useEffect, useRef, useState } from 'react'

function Cursor({ color, label, className }: { color: string; label: string; className: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute hidden items-start gap-0.5 sm:flex ${className}`}>
      <svg width="14" height="16" viewBox="0 0 14 16">
        <path d="M1 1 L13 8 L7 9.5 L4.5 15 Z" fill={color} stroke="#fff" strokeWidth="1" />
      </svg>
      <span className="mt-3 rounded-md px-2 py-[3px] text-[11px] font-semibold text-white" style={{ background: color }}>
        {label}
      </span>
    </div>
  )
}

// El nombre como una capa seleccionada en el lienzo, con su medida en vivo
export default function NameFrame() {
  const ref = useRef<HTMLHeadingElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setSize({ w: Math.round(el.offsetWidth), h: Math.round(el.offsetHeight) })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    update()
    document.fonts?.ready.then(update)
    return () => ro.disconnect()
  }, [])

  const handle = 'absolute h-[9px] w-[9px] border-[1.5px] border-blue bg-white'

  return (
    <div className="relative mt-3.5 inline-block max-w-full">
      <h1
        ref={ref}
        className="display border-[1.5px] border-blue px-2.5 pb-2 pt-0.5 text-[clamp(48px,10vw,148px)] leading-[.98] tracking-[-.02em] sm:whitespace-nowrap"
      >
        Julia Gómez
      </h1>
      <span className={`${handle} -left-[5px] -top-[5px]`} />
      <span className={`${handle} -right-[5px] -top-[5px]`} />
      <span className={`${handle} -bottom-[5px] -left-[5px]`} />
      <span className={`${handle} -bottom-[5px] -right-[5px]`} />
      <span
        aria-hidden="true"
        className={`absolute -bottom-[30px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[5px] bg-blue px-2 py-[3px] font-mono text-[11px] text-white transition-opacity ${
          size.w ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {size.w} × {size.h}
      </span>
      <Cursor color="#E8428C" label="Cliente" className="-top-[34px] right-[8%]" />
      <Cursor color="#7A3FF2" label="Mentorada" className="-bottom-14 -right-3" />
    </div>
  )
}
