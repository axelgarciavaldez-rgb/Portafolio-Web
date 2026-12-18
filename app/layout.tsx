import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })

export const metadata: Metadata = {
  title: 'Tu nombre | Portafolio profesional',
  description: 'Portafolio profesional: proyectos, habilidades y una forma de trabajar en equipo.',
}

export const viewport: Viewport = {
  themeColor: '#080a09',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="app-shell">
      <body className={`${geistSans.variable} app-body`}>{children}</body>
    </html>
  )
}
