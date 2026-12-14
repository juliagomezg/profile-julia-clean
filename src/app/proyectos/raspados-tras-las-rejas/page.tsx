import type { Metadata } from 'next'
import CaseEditor from '@/components/case/CaseEditor'
import { RASPADOS_CASE_PATH } from '@/content/site'

const description =
  'Caso de estudio: sitio de marca, videojuego, menú digital con QR, tarjeta Wallet y sistema POS para una refresquería con 30 años de historia en Hermosillo.'

export const metadata: Metadata = {
  title: 'Raspados Tras las Rejas · Caso de estudio',
  description,
  alternates: { canonical: RASPADOS_CASE_PATH },
  openGraph: {
    title: 'Raspados Tras las Rejas · Caso de estudio',
    description,
    url: RASPADOS_CASE_PATH,
    type: 'article',
  },
}

export default function RaspadosCasePage() {
  return <CaseEditor />
}
