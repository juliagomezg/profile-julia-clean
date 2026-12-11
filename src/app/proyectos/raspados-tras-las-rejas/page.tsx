import type { Metadata } from 'next'
import { Bricolage_Grotesque, IBM_Plex_Mono, Instrument_Sans } from 'next/font/google'
import CaseEditor from '@/components/case/CaseEditor'
import { RASPADOS_CASE_PATH } from '@/content/site'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bricolage',
})

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
})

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
    <div className={`${bricolage.variable} ${instrument.variable} ${plexMono.variable}`}>
      <CaseEditor />
    </div>
  )
}
