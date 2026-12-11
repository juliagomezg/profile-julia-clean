import BookWaitlist from './BookWaitlist'

const handle = 'absolute h-[9px] w-[9px] border-[1.5px] border-[#5B8DEF] bg-ink'

export default function Book() {
  return (
    <section id="en-curso" className="dot-grid-dark text-white">
      <div className="mx-auto max-w-page px-6 py-24">
        <div className="kicker text-[#7FA8FF]">03 · En camino · 2026</div>
        <div className="relative mt-11 max-w-[980px] border-[1.5px] border-[#5B8DEF] px-[30px] py-7">
          <span className={`${handle} -left-[5px] -top-[5px]`} />
          <span className={`${handle} -right-[5px] -top-[5px]`} />
          <span className={`${handle} -bottom-[5px] -left-[5px]`} />
          <span className={`${handle} -bottom-[5px] -right-[5px]`} />
          <span className="absolute -left-px -top-[30px] rounded-[5px] bg-[#5B8DEF] px-2 py-[3px] font-mono text-[11px]">
            Libro
          </span>
          <blockquote className="display text-[clamp(36px,5.6vw,72px)] leading-[1.02]">
            &ldquo;Donde la narrativa encuentra el futuro&rdquo;
          </blockquote>
        </div>
        <div className="mt-10 flex flex-wrap items-start justify-between gap-7">
          <p className="max-w-[560px] text-[19px] leading-[1.55] text-[#C4C5D4] [text-wrap:pretty]">
            Un libro en proceso sobre emprender en tiempos de inteligencia artificial. Déjame tu correo y te aviso cuando
            salga.
          </p>
          <BookWaitlist />
        </div>
      </div>
    </section>
  )
}
