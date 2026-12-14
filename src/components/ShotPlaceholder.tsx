import Image from 'next/image'

interface ShotPlaceholderProps {
  label: string
  // Captura real; si existe, ocupa el lugar del marco punteado
  src?: string
  // Ancho con que se muestra, para que Next elija el tamaño de la imagen
  sizes?: string
  // Dominio a mostrar en la barra de navegador simulada
  url?: string
  className?: string
}

// Marco de navegador para la captura de un proyecto (o su lugar vacío)
export default function ShotPlaceholder({ label, src, sizes = '(max-width: 768px) 100vw, 420px', url, className = '' }: ShotPlaceholderProps) {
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
      {src ? (
        <div className="relative flex-1">
          <Image
            src={src}
            alt={label}
            fill
            sizes={sizes}
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div
          className="grid flex-1 place-items-center p-4 text-center font-mono text-xs text-faint"
          style={{ backgroundImage: 'radial-gradient(#D6D6DE 1px, transparent 1.3px)', backgroundSize: '14px 14px' }}
        >
          {label}
        </div>
      )}
    </div>
  )
}
