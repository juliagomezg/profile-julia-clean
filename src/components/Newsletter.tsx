import { NEWSLETTER_URL } from '@/content/site'

export default function Newsletter() {
  return (
    <section id="newsletter" className="mx-auto max-w-page px-6 pb-24 pt-12">
      <div className="card grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-end gap-9 rounded-3xl p-[clamp(28px,4vw,52px)]">
        <div>
          <div className="kicker">06 · Newsletter</div>
          <h2 className="display mt-3 text-[clamp(36px,5vw,60px)] leading-[1.02]">
            Ideas que <span className="text-blue">valen la pena</span>
          </h2>
        </div>
        <div>
          <p className="text-[17px] leading-relaxed text-body">
            Reflexiones semanales sobre escritura, inteligencia artificial y creatividad. Sin spam, solo contenido que me
            emociona compartir.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-soft">
            Explora las ediciones anteriores y suscríbete directo en beehiiv.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href={NEWSLETTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[11px] bg-ink px-[22px] py-3.5 text-[15px] font-semibold text-white"
            >
              Ir al newsletter →
            </a>
            <span className="font-mono text-xs text-soft">Sin spam · Cancela cuando quieras</span>
          </div>
        </div>
      </div>
    </section>
  )
}
