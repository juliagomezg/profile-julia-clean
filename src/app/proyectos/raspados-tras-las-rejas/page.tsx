import type { Metadata } from 'next'
import CaseEditor from '@/components/case/CaseEditor'
import { RASPADOS_CASE_PATH } from '@/content/site'

const CASE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap'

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
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href={CASE_FONTS_URL} />
      <CaseEditor />
    </>
  )
}
