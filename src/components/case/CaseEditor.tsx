'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { RASPADOS_SHOT, WHATSAPP_URL, socialLinks } from '@/content/site'
import { raspadosCase, type Lang } from '@/content/case-raspados'
import ShotPlaceholder from '../ShotPlaceholder'

// Caso de estudio con la apariencia de un documento abierto en un editor:
// barra de formato, esquema a la izquierda y comentarios al margen.

const PAL = ['#3056F5', '#F2542D', '#1F9D5B', '#8B5CF6']
const PROD: Record<string, string> = {
  Web: '#3056F5', Sitio: '#3056F5', Site: '#3056F5',
  QR: '#F2542D', 'Menú': '#F2542D', Menu: '#F2542D',
  App: '#1F9D5B', POS: '#1F9D5B',
  Juego: '#8B5CF6', Game: '#8B5CF6',
  Wallet: '#15171C',
}

const LBL = {
  es: {
    from: 'De', del: 'una página web', to: 'a', ins: 'un ecosistema completo',
    outline: 'Esquema', comments: 'Comentarios', saved: 'Guardado', words: 'palabras', fig: 'Fig.',
    notes: [
      ['Resumen', 'No era una página suelta: el negocio necesitaba una presencia completa.'],
      ['Reto', 'Tres públicos distintos, un solo lenguaje visual.'],
      ['Solución', 'El QR es el puente entre el local y lo digital.'],
      ['Recorrido', 'Cada paso vive en uno de los cinco productos.'],
    ],
  },
  en: {
    from: 'From', del: 'a website', to: 'to', ins: 'a full ecosystem',
    outline: 'Outline', comments: 'Comments', saved: 'Saved', words: 'words', fig: 'Fig.',
    notes: [
      ['Overview', 'It wasn’t a standalone page: the business needed a complete presence.'],
      ['Challenge', 'Three different audiences, one visual language.'],
      ['Solution', 'The QR code bridges the shop and the digital side.'],
      ['Journey', 'Every step lives in one of the five products.'],
    ],
  },
}

const FILE = 'raspados-tras-las-rejas'
const TITLE_SHORT = 'Raspados Tras las Rejas'
const SITE_URL = 'https://www.raspadostraslasrejas.com/'
const LANG_KEY = 'jg-lang'

type Filter = 'todos' | 'propio' | 'cliente'

const pad = (n: number) => String(n).padStart(2, '0')
const countWords = (o: unknown): number =>
  typeof o === 'string'
    ? o.split(/\s+/).filter(Boolean).length
    : Array.isArray(o)
      ? o.reduce((a: number, x) => a + countWords(x), 0)
      : o && typeof o === 'object'
        ? Object.values(o).reduce((a: number, x) => a + countWords(x), 0)
        : 0

// Etiqueta gris al margen (H1, H2, ¶…), como en un editor de bloques
function Gutter({ children, top = 6 }: { children: ReactNode; top?: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -left-[46px] hidden font-ed-mono text-[10px] font-medium text-ed-ghost md:block"
      style={{ top }}
    >
      {children}
    </span>
  )
}

function SectionHead({ n, label, title }: { n: string; label: string; title: string }) {
  return (
    <>
      <Gutter top={30}>H2</Gutter>
      <div className="font-ed-mono text-xs font-medium text-ed-blue">
        {n} · {label}
      </div>
      <h2 className="mt-2 font-ed-display text-[clamp(30px,3.4vw,42px)] font-extrabold leading-[1.08] tracking-[-.025em]">
        {title}
      </h2>
    </>
  )
}

const para = 'mt-[18px] text-lg leading-[1.7] text-ed-body [text-wrap:pretty]'

export default function CaseEditor() {
  const [lang, setLang] = useState<Lang>('es')
  const [filter, setFilter] = useState<Filter>('todos')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY)
      if (saved === 'es' || saved === 'en') setLang(saved)
    } catch {}
  }, [])

  const chooseLang = (l: Lang) => {
    setLang(l)
    try {
      localStorage.setItem(LANG_KEY, l)
    } catch {}
  }

  const t = raspadosCase[lang]
  const L = LBL[lang]
  const words = countWords(t).toLocaleString(lang === 'es' ? 'es-MX' : 'en-US')

  const outline = [
    ['#b-resumen', t.overview.label],
    ['#b-reto', t.challenge.label],
    ['#b-solucion', t.idea.label],
    ['#b-recorrido', t.journey.label],
    ['#mas', t.more.label],
  ]

  const list = raspadosCase.projects
  const shown = filter === 'todos' ? list : list.filter((p) => p.kind === filter)

  return (
    <div lang={lang} className="min-h-screen bg-ed-bg font-ed-sans text-ed-ink">
      <nav className="sticky top-0 z-20 border-b border-ed-line bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <a
              href="/"
              aria-label="Julia Gómez, inicio"
              className="grid h-[30px] w-[30px] flex-none place-items-center rounded-lg bg-ed-ink font-ed-display text-xs font-bold text-white"
            >
              JG
            </a>
            <div className="truncate text-sm text-ed-muted">
              <a href="/#proyectos" className="hover:text-ed-blue">
                {t.nav.projects}
              </a>{' '}
              / <span className="font-semibold text-ed-ink">{FILE}</span>
              <span className="text-[#9A9EAA]">.doc</span>
            </div>
          </div>

          <div aria-hidden="true" className="hidden items-center gap-1 font-ed-mono text-[13px] font-medium text-ed-body lg:flex">
            <span className="rounded-md bg-[#EEF1FE] px-[9px] py-1.5 text-ed-blue">H1</span>
            <span className="px-[9px] py-1.5">H2</span>
            <span className="px-[9px] py-1.5">¶</span>
            <span className="mx-1.5 h-[18px] w-px bg-ed-line" />
            <span className="px-[9px] py-1.5 font-bold">B</span>
            <span className="px-[9px] py-1.5 italic">I</span>
            <span className="px-[9px] py-1.5 underline">U</span>
            <span className="mx-1.5 h-[18px] w-px bg-ed-line" />
            <span className="px-[9px] py-1.5 text-ed-red line-through">abc</span>
            <span className="px-[9px] py-1.5 text-ed-green underline">abc</span>
          </div>

          <div className="flex items-center gap-3.5 text-[13px]">
            <span className="hidden items-center gap-1.5 font-ed-mono text-xs text-ed-muted sm:flex">
              <span className="h-[7px] w-[7px] rounded-full bg-ed-green" />
              {L.saved} · {words} {L.words}
            </span>
            <div className="flex gap-0.5 rounded-lg bg-ed-chip p-[3px]" role="group" aria-label="Idioma / Language">
              {(['es', 'en'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => chooseLang(l)}
                  aria-pressed={lang === l}
                  className={`rounded-md px-2.5 py-[5px] font-ed-mono text-xs ${
                    lang === l ? 'bg-white font-semibold text-ed-ink shadow-[0_1px_2px_rgba(0,0,0,.12)]' : 'font-medium text-ed-muted'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <a href="#contacto" className="rounded-lg bg-ed-ink px-3.5 py-2 font-semibold text-white">
              {t.nav.contact}
            </a>
          </div>
        </div>
      </nav>

      <div className="mx-auto flex max-w-[1480px] flex-wrap items-start justify-center gap-7 px-5 pb-20 pt-7">
        <aside className="sticky top-[84px] hidden flex-[0_0_200px] pt-2 xl:block">
          <div className="font-ed-mono text-[11px] font-medium uppercase tracking-[.08em] text-ed-faint">{L.outline}</div>
          <div className="mt-3 flex flex-col gap-0.5 text-sm">
            <a href="#b-top" className="flex gap-2.5 rounded-[7px] bg-white px-2.5 py-[7px] font-semibold">
              <span className="w-[18px] font-ed-mono text-[11px] font-medium text-ed-blue">H1</span>
              {TITLE_SHORT}
            </a>
            {outline.map(([href, label]) => (
              <a key={href} href={href} className="flex gap-2.5 rounded-[7px] py-[7px] pl-[22px] pr-2.5 text-ed-body hover:bg-white/60">
                <span className="w-[18px] font-ed-mono text-[11px] font-medium text-ed-faint">H2</span>
                {label}
              </a>
            ))}
          </div>
        </aside>

        <article
          id="b-top"
          className="max-w-[860px] flex-[1_1_620px] rounded border border-ed-line bg-white px-[clamp(24px,6vw,88px)] py-[clamp(28px,6vw,84px)] shadow-[0_30px_60px_-40px_rgba(21,23,28,.35)]"
        >
          <div className="flex flex-wrap gap-2 rounded-lg border border-dashed border-ed-line bg-ed-panel px-3.5 py-3">
            <span className="px-1 py-[5px] font-ed-mono text-xs font-medium text-ed-faint">tags:</span>
            {t.hero.chips.map((label, i) => (
              <span key={label} className="flex items-center gap-[7px] rounded-full border border-ed-line bg-white px-3 py-[5px] text-[13px] font-medium">
                <span className="h-2 w-2 rounded-sm" style={{ background: PAL[i % PAL.length] }} />
                {label}
              </span>
            ))}
          </div>

          <div className="relative mt-10">
            <Gutter top={14}>H1</Gutter>
            <h1 className="font-ed-display text-[clamp(40px,5.6vw,72px)] font-extrabold leading-[1.02] tracking-[-.03em] [text-wrap:balance]">
              {L.from}{' '}
              <span className="font-semibold text-ed-red line-through decoration-[4px]">{L.del}</span> {L.to}{' '}
              <span className="text-ed-green underline decoration-[4px] underline-offset-8">{L.ins}</span>
              <span aria-hidden="true" className="ml-1.5 inline-block h-[.85em] w-1 animate-pulse bg-ed-blue align-[-.08em]" />
            </h1>
          </div>
          <div className="relative mt-[22px]">
            <Gutter>H2</Gutter>
            <p className="font-ed-display text-[clamp(20px,2vw,26px)] font-semibold leading-tight tracking-[-.01em]">{t.hero.title}</p>
          </div>
          <div className="relative mt-4">
            <Gutter>¶</Gutter>
            <p className="text-lg leading-[1.65] text-ed-body [text-wrap:pretty]">{t.hero.lead}</p>
          </div>
          <figure className="relative mt-8">
            <Gutter>img</Gutter>
            <div className="aspect-video overflow-hidden rounded-lg border border-ed-line2">
              <ShotPlaceholder label={t.hero.img} src={RASPADOS_SHOT} sizes="(max-width: 900px) 100vw, 860px" url="raspadostraslasrejas.com" />
            </div>
            <figcaption className="mt-2.5 flex flex-wrap justify-between gap-3 text-[13px] text-ed-muted">
              <span>
                {L.fig} 1 — {t.hero.img}
              </span>
              <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-ed-blue">
                {t.hero.visit}
              </a>
            </figcaption>
          </figure>

          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2.5">
            {t.metrics.map((m) => (
              <div key={m.l} className="rounded-[10px] border border-ed-line2 px-4 py-[18px]">
                <div className="font-ed-display text-5xl font-extrabold leading-none tracking-[-.03em]">{m.n}</div>
                <div className="mt-2.5 text-sm leading-[1.4] text-ed-muted">{m.l}</div>
              </div>
            ))}
          </div>

          <section id="b-resumen" className="relative mt-[72px] scroll-mt-20">
            <SectionHead n="01" label={t.overview.label} title={t.overview.title} />
            <p className={para}>{t.overview.p1}</p>
            <p className="mt-3.5 text-lg leading-[1.7] text-ed-body [text-wrap:pretty]">
              <span className="border-b-2 border-[#F2B705] bg-[#FFE58A] [box-decoration-break:clone]">{t.overview.p2}</span>
            </p>
            <div className="mt-7 overflow-hidden rounded-[10px] border border-ed-line2">
              <div className="border-b border-ed-line2 bg-ed-panel px-4 py-2.5 font-ed-mono text-xs font-medium text-ed-muted">
                {t.overview.factsTitle}
              </div>
              {t.overview.facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[130px_1fr] border-b border-ed-line3 text-[15px] last:border-b-0">
                  <span className="border-r border-ed-line3 px-4 py-[11px] text-ed-muted">{k}</span>
                  <span className="px-4 py-[11px] font-semibold">{v}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="b-reto" className="relative mt-[72px] scroll-mt-20">
            <SectionHead n="02" label={t.challenge.label} title={t.challenge.title} />
            <p className={para}>{t.challenge.intro}</p>
            <div className="mt-6 flex flex-col gap-2.5">
              {t.challenge.items.map((c, i) => (
                <div key={c.t} className="flex items-start gap-3.5 rounded-[10px] border border-ed-line2 px-[18px] py-4">
                  <span
                    className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-[5px] text-xs font-bold text-white"
                    style={{ background: PAL[i % PAL.length] }}
                  >
                    ✓
                  </span>
                  <div>
                    <div className="text-[17px] font-bold">{c.t}</div>
                    <div className="mt-1 text-[15px] leading-normal text-ed-muted">{c.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="b-solucion" className="relative mt-[72px] scroll-mt-20">
            <SectionHead n="03" label={t.idea.label} title={t.idea.title} />
            <p className={para}>{t.idea.intro}</p>
            <div className="mt-8 flex flex-col gap-11">
              {t.idea.products.map((p, i) => (
                <figure key={p.name}>
                  <div className="aspect-video overflow-hidden rounded-lg border border-ed-line2">
                    <ShotPlaceholder label={p.img} />
                  </div>
                  <figcaption className="mt-4">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-ed-mono text-xs font-medium text-ed-faint">
                        {L.fig} {i + 2}
                      </span>
                      <h3 className="font-ed-display text-[26px] font-bold tracking-[-.02em]">{p.name}</h3>
                      <span
                        className="rounded-[5px] px-2 py-[3px] font-ed-mono text-xs font-medium text-white"
                        style={{ background: PROD[p.tag] ?? '#3056F5' }}
                      >
                        {p.tag}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[17px] leading-[1.65] text-ed-body [text-wrap:pretty]">{p.desc}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.bullets.map((b) => (
                        <code key={b} className="rounded-[5px] bg-ed-chip px-2 py-1 font-ed-mono text-[13px] font-medium text-ed-body">
                          {b}
                        </code>
                      ))}
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section id="b-recorrido" className="relative mt-[72px] scroll-mt-20">
            <SectionHead n="04" label={t.journey.label} title={t.journey.title} />
            <p className={para}>{t.journey.intro}</p>
            <ol className="mt-6 border-t border-ed-line2">
              {t.journey.steps.map((s, i) => (
                <li
                  key={s.t}
                  className="grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3.5 border-b border-ed-line2 px-1 py-3.5"
                >
                  <span className="font-ed-mono text-[13px] font-medium text-ed-faint">{pad(i + 1)}.</span>
                  <div>
                    <span className="text-base font-bold">{s.t}</span>
                    <span className="text-[15px] text-ed-muted"> — {s.d}</span>
                  </div>
                  <span
                    className="rounded-[5px] px-2 py-[3px] font-ed-mono text-xs font-medium text-white"
                    style={{ background: PROD[s.p] ?? '#6B6F7B' }}
                  >
                    {s.p}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <div className="relative mt-20">
            <div
              aria-hidden="true"
              className="inline-flex items-center gap-0.5 rounded-lg bg-ed-ink p-1 font-ed-mono text-xs font-medium text-white shadow-[0_10px_20px_-8px_rgba(21,23,28,.5)]"
            >
              <span className="px-2 py-[5px] font-bold">B</span>
              <span className="px-2 py-[5px] italic">I</span>
              <span className="px-2 py-[5px]">H2</span>
              <span className="rounded-[5px] bg-ed-blue px-2 py-[5px]">“ ”</span>
            </div>
            <blockquote className="mt-3 font-ed-display text-[clamp(26px,3vw,36px)] font-bold leading-[1.3] tracking-[-.02em]">
              <span className="bg-[rgba(48,86,245,.16)] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
                “{t.quote}”
              </span>
            </blockquote>
          </div>
        </article>

        <aside className="flex min-w-[240px] flex-[0_1_270px] flex-col gap-3.5 pt-2">
          <div className="font-ed-mono text-[11px] font-medium uppercase tracking-[.08em] text-ed-faint">
            {L.comments} · {L.notes.length}
          </div>
          {L.notes.map(([anchor, text]) => (
            <div key={anchor} className="rounded-xl border border-ed-line bg-white px-4 py-3.5 shadow-[0_10px_24px_-18px_rgba(21,23,28,.4)]">
              <div className="flex items-center gap-2">
                <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-ed-ink font-ed-display text-[10px] font-bold text-white">
                  JG
                </span>
                <span className="text-[13px] font-semibold">Julia Gómez</span>
                <span className="ml-auto font-ed-mono text-[11px] font-medium text-ed-faint">{anchor}</span>
              </div>
              <p className="mt-2.5 text-sm leading-normal text-ed-body">{text}</p>
            </div>
          ))}
        </aside>
      </div>

      <section id="mas" className="mx-auto max-w-[1180px] scroll-mt-20 px-5 pb-24 pt-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="font-ed-mono text-xs font-medium text-ed-blue">{t.more.label}</div>
            <h2 className="mt-2 font-ed-display text-[clamp(34px,4.4vw,56px)] font-extrabold leading-none tracking-[-.03em]">
              {t.more.title}
            </h2>
          </div>
          <div className="flex flex-wrap gap-0.5 rounded-[10px] border border-ed-line bg-white p-1">
            {(['todos', 'propio', 'cliente'] as const).map((id) => {
              const count = id === 'todos' ? list.length : list.filter((p) => p.kind === id).length
              const active = filter === id
              return (
                <button
                  key={id}
                  onClick={() => setFilter(id)}
                  aria-pressed={active}
                  className={`rounded-[7px] px-3.5 py-2 text-sm ${active ? 'bg-ed-ink font-semibold text-white' : 'font-medium text-ed-body'}`}
                >
                  {t.more.filters[id]} <span className="font-ed-mono text-xs opacity-55">{pad(count)}</span>
                </button>
              )
            })}
          </div>
        </div>
        <div className="mt-7 grid grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] gap-3">
          {shown.map((p) => {
            const current = 'current' in p && p.current
            const href = current ? '#b-top' : p.link ?? '/#proyectos'
            const external = !current && Boolean(p.link)
            return (
              <a
                key={p.title}
                href={href}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                className={`flex items-start gap-3.5 rounded-xl bg-white p-4 transition-shadow hover:shadow-[0_10px_24px_-18px_rgba(21,23,28,.5)] ${
                  current ? 'border-[1.5px] border-ed-blue' : 'border border-ed-line'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-[42px] w-[34px] flex-none rounded border border-ed-line"
                  style={{ background: 'repeating-linear-gradient(#fff 0 8px,#E3E5EA 8px 9px)', backgroundPosition: '0 6px' }}
                />
                <div className="min-w-0">
                  <div className="text-base font-bold">{p.title}</div>
                  <div className="mt-[3px] text-[13px] leading-[1.4] text-ed-muted">{p[lang].line}</div>
                  <div className={`mt-2 font-ed-mono text-[11px] font-medium ${current ? 'text-ed-blue' : 'text-ed-faint'}`}>
                    {current ? t.more.here : p[lang].group}
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </section>

      <section id="contacto" className="bg-ed-coral text-white">
        <div className="mx-auto max-w-[1180px] px-5 pb-10 pt-24">
          <div className="font-ed-mono text-xs font-medium text-[#FFE1D6]">{t.contact.label}</div>
          <h2 className="mt-3.5 max-w-[960px] font-ed-display text-[clamp(44px,7vw,96px)] font-extrabold leading-[.98] tracking-[-.035em]">
            {t.contact.title}
            <span aria-hidden="true" className="ml-[.08em] inline-block h-[.8em] w-[.09em] bg-white align-[-.06em]" />
          </h2>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-[10px] bg-ed-ink px-[26px] py-4 text-base font-semibold text-white"
          >
            {t.contact.cta}
          </a>
          <div className="mt-24 flex flex-wrap justify-between gap-6 border-t border-white/35 pt-6 text-sm">
            <nav className="flex flex-wrap gap-[22px]">
              {socialLinks.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="text-[#FFE1D6]">{t.contact.footer}</div>
          </div>
        </div>
      </section>
    </div>
  )
}
