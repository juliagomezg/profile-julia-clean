import { stats } from '@/content/site'
import Inspector from './Inspector'
import NameFrame from './NameFrame'

const tags = [
  { label: 'Hermosillo, Sonora · México', color: '#2F6FE8' },
  { label: 'Product builder', color: '#E8428C' },
  { label: 'Creativa', color: '#22A55B' },
  { label: 'Escritora', color: '#F07A1A' },
]

export default function Hero() {
  return (
    <header id="top" className="relative mx-auto max-w-page px-6 pb-10 pt-16">
      <div className="flex flex-wrap gap-2.5">
        {tags.map((t) => (
          <span key={t.label} className="card flex items-center gap-2 rounded-full px-3.5 py-[7px] text-sm font-medium">
            <span className="h-[9px] w-[9px] rounded-sm" style={{ background: t.color }} />
            {t.label}
          </span>
        ))}
      </div>

      <div className="kicker mt-11">— Construyo lo que imagino</div>
      <NameFrame />

      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-start gap-10">
        <div>
          <p className="text-[clamp(19px,1.8vw,23px)] leading-normal text-body [text-wrap:pretty]">
            Construyo ecosistemas digitales desde cero — sitios, apps, sistemas, productos con identidad propia. Para
            clientes que tienen algo que decir y para ideas que no puedo dejar de imaginar.
          </p>
          <p className="mt-[18px] text-[17px] leading-relaxed text-muted [text-wrap:pretty]">
            Cuando veo un problema interesante, lo más probable es que ya esté construyendo la solución. Eso aplica para
            mis clientes y para mí misma.
          </p>
          <div className="mt-[30px] flex flex-wrap gap-3">
            <a href="#proyectos" className="rounded-[11px] bg-ink px-[22px] py-3.5 text-[15px] font-semibold text-white">
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="card rounded-[11px] px-[22px] py-3.5 text-[15px] font-semibold transition-colors hover:text-blue"
            >
              Hablemos →
            </a>
          </div>
        </div>
        <Inspector />
      </div>

      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-3.5">
        {stats.map((s) => (
          <div key={s.label} className="card rounded-[18px] px-[22px] py-6">
            <div className="display text-[52px] leading-none tracking-normal">{s.n}</div>
            <div className="mt-3.5 text-sm text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </header>
  )
}
