import type { ReactNode } from 'react'

interface SectionTitleProps {
  kicker: string
  title: string
  aside?: ReactNode
}

export default function SectionTitle({ kicker, title, aside }: SectionTitleProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <div className="kicker">{kicker}</div>
        <h2 className="display mt-2.5 text-[clamp(40px,6vw,76px)] leading-none">{title}</h2>
      </div>
      {aside}
    </div>
  )
}
