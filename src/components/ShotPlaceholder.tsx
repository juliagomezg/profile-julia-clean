interface ShotPlaceholderProps {
  label: string
  // Dominio a mostrar en la barra de navegador simulada
  url?: string
  className?: string
}

// Marco para una captura de pantalla que todavía no existe
export default function ShotPlaceholder({ label, url, className = '' }: ShotPlaceholderProps) {
  return (
    <div className={`flex h-full w-full flex-col bg-[#F1F1F5] ${className}`}>
      {url && (
        <div className="flex items-center gap-2 border-b border-line bg-white/70 px-3 py-2">
          <span className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
          </span>
          <span className="mx-auto truncate rounded-md border border-line bg-white px-3 py-0.5 font-mono text-[11px] text-soft">
            {url}
          </span>
        </div>
      )}
      <div
        className="grid flex-1 place-items-center p-4 text-center font-mono text-xs text-faint"
        style={{ backgroundImage: 'radial-gradient(#D6D6DE 1px, transparent 1.3px)', backgroundSize: '14px 14px' }}
      >
        {label}
      </div>
    </div>
  )
}
