export interface Stat {
  n: string
  label: string
}

export interface Discipline {
  title: string
  text: string
  color: string
}

export type ProjectKind = 'propio' | 'cliente'

export interface Project {
  kind: ProjectKind
  title: string
  text: string
  group: string
  meta: string
  status: string
  // Color del punto de estado
  dot: string
  // Sitio en vivo; sin él la tarjeta no muestra enlace externo
  href?: string
  // Caso de estudio dentro de este sitio
  caseHref?: string
  // Captura del proyecto en /public; sin ella se muestra el marco vacío
  shot?: string
}

export interface MediaItem {
  kind: string
  title: string
  text: string
  cta: string
  href: string
  color: string
}

export interface NavLink {
  href: string
  label: string
}
