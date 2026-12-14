import Image from 'next/image'
import { highlights } from '@/content/site'

const colors = ['#2F6FE8', '#E8428C', '#22A55B', '#F07A1A']

export default function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-page px-6 py-[72px]">
      <div className="kicker">05 · Sobre mí</div>
      <div className="mt-[18px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] items-start gap-12">
        <div>
        <p className="display-bold text-[clamp(26px,2.8vw,36px)] leading-[1.18] tracking-[-.01em] [font-stretch:108%] [text-wrap:pretty]">
          Soy de las personas que cuando encuentran un problema interesante, ya están pensando en cómo construir la
          solución. A veces eso es para un cliente. A veces es para mí misma. Siempre tiene{' '}
          <span className="text-blue">identidad</span>, <span className="text-pink">propósito</span> y mucha creatividad.
        </p>
          <div className="relative mt-8 aspect-square w-full max-w-[340px] card overflow-hidden rounded-[20px]">
            <Image
              src="/img/julia-gomez.png"
              alt="Julia Gómez"
              fill
              sizes="340px"
              className="object-contain object-bottom"
            />
          </div>
        </div>
        <div className="card rounded-[20px] px-7 pb-3 pt-7">
          <p className="text-[17px] leading-[1.65] text-body [text-wrap:pretty]">
            Soy Julia Gómez — product builder, escritora y mentora desde Hermosillo, Sonora. Construyo la presencia digital
            completa de negocios que tienen historia y algo que decir: su sitio, su app, su sistema, todo con identidad
            propia.
          </p>
          <p className="mt-4 text-[17px] leading-[1.65] text-body [text-wrap:pretty]">
            También tengo mis propios productos — algunos vivos, uno en stealth, otro que construí porque no quería comprar
            la versión comercial. Y escribo, porque la narrativa es parte de cómo pienso y cómo construyo.
          </p>
          <ul className="mt-[22px] border-t border-line2">
            {highlights.map((h, i) => (
              <li key={h} className="flex gap-3.5 border-b border-line2 py-3.5 text-[15px] font-medium last:border-b-0">
                <span className="mt-1.5 h-[9px] w-[9px] flex-none rounded-sm" style={{ background: colors[i % colors.length] }} />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
