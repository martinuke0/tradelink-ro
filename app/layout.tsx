import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'TradeLink RO - Meseriași locali',
  description: 'Găsește electricieni, instalatori, zugravi în orașul tău. Cerere > ofertă.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}
