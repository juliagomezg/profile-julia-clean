import { disciplines } from '@/content/site'
import SectionTitle from './SectionTitle'

export default function Disciplines() {
  return (
    <section className="mx-auto max-w-page px-6 py-[72px]">
      <SectionTitle
        kicker="01 · Disciplinas"
        title="Qué construyo"
        aside={<div className="font-mono text-[13px] text-soft">{String(disciplines.length).padStart(2, '0')} disciplinas</div>}
      />
      <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-3.5">
        {disciplines.map((d) => (
          <div key={d.title} className="card rounded-[18px] px-6 pb-7 pt-[26px]">
            <span className="block h-3 w-3 rounded-[3px]" style={{ background: d.color }} />
            <h3 className="display-bold mb-2.5 mt-[26px] text-[22px] leading-[1.1]">{d.title}</h3>
            <p className="text-[15px] leading-[1.55] text-muted">{d.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
