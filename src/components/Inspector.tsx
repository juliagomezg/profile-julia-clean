'use client'

import { useState } from 'react'

const rows = [
  ['Rol', 'Product builder, creativa y escritora'],
  ['Base', 'Hermosillo, Sonora · México'],
  ['Construye', 'Sitios, apps, sistemas y productos'],
  ['Mentoría', '+100 personas'],
]

const tabs = [
  { id: 'design', label: 'Diseño' },
  { id: 'code', label: 'Código' },
] as const

// Panel tipo inspector de propiedades: la misma ficha en "Diseño" o en CSS
export default function Inspector() {
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('design')

  return (
    <div className="card rounded-[18px] px-[22px] pb-2 pt-5 shadow-[0_24px_60px_-20px_rgba(27,28,43,.22)]">
      <div role="tablist" className="flex gap-1.5 border-b border-[#E6E6EC] pb-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full border px-4 py-[7px] text-sm ${
              tab === t.id ? 'border-ink bg-ink font-semibold text-white' : 'border-line bg-white font-medium text-body'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'design' ? (
        <dl className="grid grid-cols-[110px_1fr] text-[15px]">
          {rows.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="border-b border-line2 py-3.5 text-soft">{k}</dt>
              <dd className="border-b border-line2 py-3.5 font-semibold">{v}</dd>
            </div>
          ))}
          <dt className="py-3.5 text-soft">Escribiendo</dt>
          <dd className="flex items-center gap-2 py-3.5 font-semibold">
            <span className="h-2 w-2 rounded-full bg-green" />
            Libro · 2026
          </dd>
        </dl>
      ) : (
        <div className="pb-[18px] pt-4 font-mono text-[13px] leading-[1.85] text-body">
          <div className="text-faint">/* lo mismo, en CSS */</div>
          <div>
            <span className="text-violet">.julia-gomez</span> {'{'}
          </div>
          <div className="pl-[2ch]">
            rol: <span className="text-blue">product-builder, creativa, escritora</span>;
          </div>
          <div className="pl-[2ch]">
            base: <span className="text-blue">hermosillo, sonora, mx</span>;
          </div>
          <div className="pl-[2ch]">
            construye: <span className="text-blue">sitios, apps, sistemas, productos</span>;
          </div>
          <div className="pl-[2ch]">
            mentorados: <span className="text-orange">100+</span>;
          </div>
          <div className="pl-[2ch]">
            escribiendo: <span className="text-green">libro-2026</span>;
          </div>
          <div>{'}'}</div>
        </div>
      )}
    </div>
  )
}
