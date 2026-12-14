import { media } from '@/content/site'
import SectionTitle from './SectionTitle'

export default function Media() {
  return (
    <section id="media" className="mx-auto max-w-page px-6 pb-[72px] pt-24">
      <SectionTitle kicker={`04 · ${String(media.length).padStart(2, '0')} piezas`} title="Media" />
      <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3.5">
        {media.map((m, i) => (
          <a
            key={m.href}
            href={m.href}
            target="_blank"
            rel="noopener noreferrer"
            className="card group flex flex-col gap-3 rounded-[18px] px-6 py-[26px] transition-shadow hover:shadow-[0_24px_60px_-28px_rgba(27,28,43,.35)]"
          >
            <div className="flex items-center gap-2.5 font-mono text-xs text-soft">
              <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: m.color }} />
              {String(i + 1).padStart(2, '0')} · {m.kind}
            </div>
            <h3 className="display-bold mt-2 text-[22px] leading-[1.1]">{m.title}</h3>
            <p className="text-[15px] leading-[1.55] text-muted">{m.text}</p>
            <span className="mt-auto pt-2 text-sm font-semibold group-hover:text-blue">{m.cta} →</span>
          </a>
        ))}
      </div>
    </section>
  )
}
