'use client'

import { useState } from 'react'
import { projects } from '@/content/site'
import type { ProjectKind } from '@/types'
import SectionTitle from './SectionTitle'
import ShotPlaceholder from './ShotPlaceholder'

type Filter = 'todos' | ProjectKind

const filters: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'propio', label: 'Productos propios' },
  { id: 'cliente', label: 'Para clientes' },
]

const pad = (n: number) => String(n).padStart(2, '0')
const domain = (href: string) => new URL(href).hostname.replace(/^www\./, '')

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('todos')
  const numbered = projects.map((p, i) => ({ ...p, num: pad(i + 1) }))
  const shown = filter === 'todos' ? numbered : numbered.filter((p) => p.kind === filter)

  const filterBar = (
    <div className="card flex flex-wrap gap-1.5 rounded-full p-[5px]">
      {filters.map((f) => {
        const count = f.id === 'todos' ? projects.length : projects.filter((p) => p.kind === f.id).length
        const active = filter === f.id
        return (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            aria-pressed={active}
            className={`rounded-full px-4 py-2 text-sm ${active ? 'bg-ink font-semibold text-white' : 'font-medium text-body'}`}
          >
            {f.label} <span className="font-mono text-xs opacity-55">{pad(count)}</span>
          </button>
        )
      })}
    </div>
  )

  return (
    <section id="proyectos" className="mx-auto max-w-page px-6 py-[72px]">
      <SectionTitle kicker={`02 · ${pad(projects.length)} builds`} title="Proyectos" aside={filterBar} />

      <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(min(100%,350px),1fr))] gap-[18px]">
        {shown.map((p) => (
          <article key={p.title} className="card flex flex-col rounded-[20px] p-3">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
              <ShotPlaceholder label={p.href || p.shot ? `Captura · ${p.title}` : 'En construcción'} src={p.shot} url={p.href && domain(p.href)} />
            </div>
            <div className="flex flex-1 flex-col px-2.5 pb-3 pt-[18px]">
              <div className="font-mono text-xs text-soft">
                {p.num} · {p.group}
              </div>
              <h3 className="display-bold mb-2 mt-2.5 text-2xl leading-[1.1]">{p.title}</h3>
              <p className="text-[15px] leading-[1.55] text-muted [text-wrap:pretty]">{p.text}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 pt-[18px]">
                <div className="flex flex-wrap gap-1.5">
                  <span className="flex items-center gap-1.5 rounded-full bg-chip px-[11px] py-[5px] text-xs font-semibold">
                    <span className="h-[7px] w-[7px] rounded-full" style={{ background: p.dot }} />
                    {p.status}
                  </span>
                  <span className="rounded-full bg-chip px-[11px] py-[5px] text-xs text-muted">{p.meta}</span>
                </div>
                <div className="flex gap-4 text-sm font-semibold">
                  {p.caseHref && (
                    <a href={p.caseHref} className="text-blue hover:underline">
                      Ver caso →
                    </a>
                  )}
                  {p.href && (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="hover:text-blue">
                      {p.caseHref ? 'Sitio ↗' : 'Ver →'}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
