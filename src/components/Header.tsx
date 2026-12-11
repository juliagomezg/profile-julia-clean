import { navLinks } from '@/content/site'

export default function Header() {
  return (
    <nav className="sticky top-0 z-20 border-b border-line bg-[rgba(244,244,247,.86)] backdrop-blur-[12px]">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-6 py-3">
        <a href="#top" className="flex items-center gap-2.5 text-[15px] font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-[7px] bg-ink font-display text-[11px] font-black text-white">
            JG
          </span>
          <span>Julia Gómez</span>
        </a>
        <div className="flex flex-wrap items-center gap-x-[22px] gap-y-2 text-sm text-[#4A4B5C]">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hidden transition-colors hover:text-blue md:inline">
              {l.label}
            </a>
          ))}
          <a href="#contacto" className="rounded-[9px] bg-ink px-4 py-[9px] text-[13px] font-semibold text-white">
            Contacto
          </a>
        </div>
      </div>
    </nav>
  )
}
