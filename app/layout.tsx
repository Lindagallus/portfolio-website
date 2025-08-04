import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'Linda Gallus - Digital Technology Visionary',
  description: 'Strategic Planner • Agile Evangelist • IT Leader with 25+ Years of Excellence in Digital Transformation',
  generator: 'Next.js',
  keywords: ['portfolio', 'IT leader', 'agile coach', 'digital transformation', 'technology management'],
  authors: [{ name: 'Linda Gallus' }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
