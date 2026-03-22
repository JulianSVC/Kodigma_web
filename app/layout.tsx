import type { Metadata } from 'next'
import { Inter, Rajdhani } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const rajdhani = Rajdhani({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-rajdhani',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Kodigma - Software Potente para Negocios que Crecen',
  description: 'Core POS, Manager Pro y desarrollo de software a medida en Colombia. Transformamos tus ideas en tecnología.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} ${rajdhani.variable} font-sans bg-[#0B0E14] text-white`}>
        {children}
      </body>
    </html>
  )
}