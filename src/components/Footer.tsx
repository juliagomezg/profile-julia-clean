import { WHATSAPP_URL, socialLinks } from '@/content/site'

export default function Footer() {
  return (
    <footer id="contacto" className="bg-grape text-white">
      <div className="mx-auto max-w-page px-6 pb-10 pt-24">
        <div className="kicker text-[#D9CCFF]">07 · Conectemos</div>
        <h2 className="display mt-3.5 max-w-[980px] text-[clamp(44px,7vw,96px)] leading-[.98] tracking-[-.02em]">
          ¿Tienes un proyecto con impacto social?
        </h2>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block rounded-xl bg-white px-[26px] py-4 text-base font-semibold text-ink"
        >
          Escribir por WhatsApp →
        </a>
        <div className="mt-24 flex flex-wrap justify-between gap-6 border-t border-white/25 pt-6 text-sm">
          <nav className="flex flex-wrap gap-[22px]">
            {socialLinks.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="text-[#D9CCFF]">Julia Gómez © {new Date().getFullYear()} · Todos los derechos reservados</div>
        </div>
      </div>
    </footer>
  )
}
